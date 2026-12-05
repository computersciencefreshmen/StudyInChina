export type CvDeepInsights = {
  focusKeywords: string[]
  strengths: string[]
  gapsToVerify: string[]
  summary: string | null
}

export type ProgramFitEvaluation = {
  fitVerdict: 'strong' | 'moderate' | 'stretch' | 'verify'
  headline: string
  advantages: string[]
  risks: string[]
  actionPlan: string[]
  questionsForAdmissions: string[]
}

export type ProgramFitQuickPromptId = 'passport' | 'scores' | 'budget' | 'deadline'
export type ProgramFitFactCategory = 'passport' | 'scores' | 'budget' | 'timeline' | 'other'
export type ProgramFitGroundSource =
  | 'eligibility'
  | 'language'
  | 'deadline'
  | 'tuition'
  | 'materials'
  | 'profile'

export type ProgramFitSupplementaryFact = {
  id: string
  category: ProgramFitFactCategory
  text: string
}

export type ProgramFitChatTurn = {
  role: 'user' | 'assistant'
  content: string
}

export type ProgramFitChatResponse = {
  reply: string
  groundedIn: ProgramFitGroundSource[]
  unconfirmedNote: string | null
  detectedFacts: Array<{ category: ProgramFitFactCategory; text: string }>
  suggestReevaluate: boolean
}

export type ProgramFitChatMessage = ProgramFitChatTurn & {
  id: string
  createdAt: number
  groundedIn?: ProgramFitGroundSource[]
  unconfirmedNote?: string | null
  detectedFacts?: Array<{ category: ProgramFitFactCategory; text: string }>
  suggestReevaluate?: boolean
  kind?: 'message' | 'reevaluated'
}

export type ProgramCycleAdvisorState = {
  evaluation: ProgramFitEvaluation | null
  evaluationVersion: number
  evaluatedFactsSnapshot: string[]
  evaluatedProfileSignature?: string
  messages: ProgramFitChatMessage[]
  draft: string
}
