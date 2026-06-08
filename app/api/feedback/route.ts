import { anthropic, MODEL } from '@/lib/anthropic'
import { buildFeedbackSystemPrompt, buildFeedbackUserPrompt } from '@/lib/prompts'
import type { QuestionType } from '@/lib/types'

export async function POST(request: Request) {
  const { question, answer, type, isMultipleChoice } = (await request.json()) as {
    question: string
    answer: string
    type: QuestionType
    isMultipleChoice: boolean
  }

  const isBehavioral = type === 'behavioral'

  const properties: Record<string, unknown> = {
    score: {
      type: 'string',
      enum: ['excellent', 'good', 'needs_work'],
      description: 'Overall performance rating',
    },
    strengths: {
      type: 'array',
      items: { type: 'string' },
      description: '2–4 specific things the candidate did well',
    },
    improvements: {
      type: 'array',
      items: { type: 'string' },
      description: '2–4 specific areas to improve or points missed',
    },
  }

  if (isBehavioral) {
    properties.starBreakdown = {
      type: 'object',
      description: 'Whether each STAR component was present and addressed',
      properties: {
        situation: { type: 'boolean' },
        task: { type: 'boolean' },
        action: { type: 'boolean' },
        result: { type: 'boolean' },
      },
      required: ['situation', 'task', 'action', 'result'],
    }
  }

  const response = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 1024,
    system: buildFeedbackSystemPrompt(),
    tools: [
      {
        name: 'provide_feedback',
        description: 'Structured feedback on the candidate interview answer',
        input_schema: {
          type: 'object' as const,
          properties,
          required: isBehavioral
            ? ['score', 'strengths', 'improvements', 'starBreakdown']
            : ['score', 'strengths', 'improvements'],
        },
      },
    ],
    tool_choice: { type: 'tool', name: 'provide_feedback' },
    messages: [
      {
        role: 'user',
        content: buildFeedbackUserPrompt(question, answer, type, isMultipleChoice),
      },
    ],
  })

  const toolUse = response.content.find((b) => b.type === 'tool_use')
  if (!toolUse || toolUse.type !== 'tool_use') {
    return Response.json({ error: 'Failed to generate feedback' }, { status: 500 })
  }

  return Response.json(toolUse.input)
}
