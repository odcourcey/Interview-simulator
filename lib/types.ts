export type QuestionType = 'behavioral' | 'case' | 'situational'
export type Difficulty = 'easy' | 'medium' | 'hard'
export type Score = 'excellent' | 'good' | 'needs_work'

export interface SetupConfig {
  type: QuestionType
  difficulty: Difficulty
  jobDescription: string
}

export interface GeneratedQuestion {
  question: string
  multipleChoice: string[]
}

export interface FeedbackResult {
  score: Score
  strengths: string[]
  improvements: string[]
  starBreakdown?: {
    situation: boolean
    task: boolean
    action: boolean
    result: boolean
  }
}
