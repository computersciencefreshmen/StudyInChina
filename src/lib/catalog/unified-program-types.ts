import type { DegreeLevel, University } from '../data/types'
import type { ProgramCatalogItem, ProgramCatalogResult } from '../program-catalog'
import type { ThirdPartyProgram } from '../third-party-programs'

export type ScholarshipLinkage = {
  kind: 'program' | 'university_scope'
  scholarshipNames: string[]
}

export type CollectedSourceDeclaredMeta = {
  intake: 'spring' | 'autumn' | 'other' | null
  deadline: string | null
  applicationState: 'open' | 'closed' | 'not-announced'
  annualTuitionCny: number | null
  degreePendingVerification: boolean
}

export type CollectedProgramItem = {
  detailState?: 'summary'
  collected: ThirdPartyProgram
  university?: University
  degree?: DegreeLevel
  languages: string[]
  sources: ThirdPartyProgram[]
  sourceDeclared?: CollectedSourceDeclaredMeta
  scholarshipLinkage?: ScholarshipLinkage
}
export type ReviewedProgramItem = ProgramCatalogItem & {
  sources?: ThirdPartyProgram[]
  scholarshipLinkage?: ScholarshipLinkage
}
export type UnifiedProgramItem = ReviewedProgramItem | CollectedProgramItem
export type UnifiedProgramResult = Omit<ProgramCatalogResult, 'items'> & {
  items: UnifiedProgramItem[]
  partialItems: UnifiedProgramItem[]
  partialTotal: number
  partialPage: number
  partialPageCount: number
  partialPageSize: number
  revision: string
  sourceConditionsUnknown: number
}
export type ProgramProjection = {
  items: UnifiedProgramItem[]
  aliases: Map<string, string>
  bySlug: Map<string, UnifiedProgramItem>
}

/** Cached projection per immutable catalogue bundle (see unified-program-projection.ts). */
export type ProjectionCacheEntry = {
  captured: ThirdPartyProgram[]
  today: string
  revision: string | undefined
  excludedKey: string
  value: ProgramProjection
}
