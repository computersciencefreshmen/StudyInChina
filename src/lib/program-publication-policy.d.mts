export declare const WITHDRAWN_SCHOOL_IDS: ReadonlySet<string>
export declare const WITHDRAWN_PROGRAM_IDS: ReadonlySet<string>

export function isWithdrawnProgramSlugOrId(slugOrId: string): boolean

export function programWithdrawalReason(record: {
  id?: string
  name?: string
  schoolId?: string
  schoolName?: string
  provider?: string
}): 'withdrawn_listing' | 'test_listing' | 'administrative_service' | 'commercial_training' | null
