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
