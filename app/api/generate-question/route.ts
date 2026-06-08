import { anthropic, MODEL } from '@/lib/anthropic'
import { buildQuestionSystemPrompt, buildQuestionUserPrompt } from '@/lib/prompts'
import type { Difficulty, QuestionType } from '@/lib/types'

export async function POST(request: Request) {
  const { type, difficulty, jobDescription } = (await request.json()) as {
    type: QuestionType
    difficulty: Difficulty
    jobDescription?: string
  }

  const response = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 1024,
    system: buildQuestionSystemPrompt(),
    tools: [
      {
        name: 'generate_question',
        description: 'Output the interview question and multiple choice options',
        input_schema: {
          type: 'object' as const,
          properties: {
            question: {
              type: 'string',
              description: 'The interview question',
            },
            multipleChoice: {
              type: 'array',
              items: { type: 'string' },
              description: 'Exactly 4 multiple-choice answer options',
              minItems: 4,
              maxItems: 4,
            },
          },
          required: ['question', 'multipleChoice'],
        },
      },
    ],
    tool_choice: { type: 'tool', name: 'generate_question' },
    messages: [
      {
        role: 'user',
        content: buildQuestionUserPrompt(type, difficulty, jobDescription),
      },
    ],
  })

  const toolUse = response.content.find((b) => b.type === 'tool_use')
  if (!toolUse || toolUse.type !== 'tool_use') {
    return Response.json({ error: 'Failed to generate question' }, { status: 500 })
  }

  return Response.json(toolUse.input)
}
