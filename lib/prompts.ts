import type { Difficulty, QuestionType } from './types'

const USER_PROFILE = `
The candidate is an entry-level / new-grad professional targeting Business & Finance roles
(consulting, finance, operations, and strategy). They have 0–2 years of experience.
Calibrate question complexity and feedback expectations accordingly — be encouraging but honest,
and reference frameworks common in consulting/finance (MECE, STAR, case frameworks, etc.) where relevant.
`.trim()

const TYPE_LABELS: Record<QuestionType, string> = {
  behavioral: 'Behavioral (STAR method)',
  case: 'Open-ended Case',
  situational: 'Situational Judgment',
}

const DIFFICULTY_GUIDANCE: Record<Difficulty, string> = {
  easy: 'This should be a straightforward question with clear, concrete scenarios an entry-level candidate would plausibly have encountered.',
  medium: 'This should require some depth and structured thinking, appropriate for a competitive internship or first full-time role interview.',
  hard: 'This should be a challenging, nuanced question that tests analytical depth and maturity beyond typical entry-level expectations.',
}

export function buildQuestionSystemPrompt(): string {
  return `You are an expert interview coach specializing in Business & Finance careers. ${USER_PROFILE}`
}

export function buildQuestionUserPrompt(
  type: QuestionType,
  difficulty: Difficulty,
  jobDescription?: string
): string {
  const jdSection = jobDescription
    ? `\n\nJob Description Context:\n"""\n${jobDescription.slice(0, 3000)}\n"""\nTailor the question specifically to this role.`
    : ''

  return `Generate one ${TYPE_LABELS[type]} interview question at ${difficulty.toUpperCase()} difficulty.

${DIFFICULTY_GUIDANCE[difficulty]}${jdSection}

Also generate exactly 4 multiple-choice answer options for the question. For behavioral questions, options should vary in how well they apply the STAR method. For case/situational questions, options should vary in analytical rigor and business acumen.

One option should be clearly excellent, two should be mediocre or partially correct, and one should be notably weak or wrong.`
}

export function buildFeedbackSystemPrompt(): string {
  return `You are an expert interview coach specializing in Business & Finance careers. ${USER_PROFILE}

Your feedback is specific, actionable, and calibrated to entry-level expectations. You reference real frameworks (STAR, MECE, pyramid principle) where relevant. You are encouraging but direct about gaps.`
}

export function buildFeedbackUserPrompt(
  question: string,
  answer: string,
  type: QuestionType,
  isMultipleChoice: boolean
): string {
  const answerContext = isMultipleChoice
    ? `The candidate selected this multiple-choice option: "${answer}"`
    : `The candidate wrote this free-form answer: "${answer}"`

  const evaluationGuidance =
    type === 'behavioral'
      ? `Evaluate using the STAR framework (Situation, Task, Action, Result). Check whether each component is present and well-developed.`
      : type === 'case'
      ? `Evaluate the logical structure, business acumen, use of frameworks (MECE, hypothesis-driven thinking), and clarity of recommendation.`
      : `Evaluate the judgment shown, stakeholder awareness, prioritization logic, and whether the response demonstrates professional maturity.`

  return `Interview Question: "${question}"

${answerContext}

${evaluationGuidance}

Provide detailed feedback including: overall score, specific strengths, specific areas for improvement, and (for behavioral questions only) whether each STAR component was present.`
}
