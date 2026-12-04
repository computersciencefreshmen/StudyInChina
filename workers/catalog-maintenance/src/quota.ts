import { isCurrentQuotaWindow } from '../../../scripts/ingestion/minimax-quota-window'
import { nowIso, record } from './util'

type FiveHourQuota = { checkedAt: string; fiveHourRemaining: number; fiveHourStart: string; fiveHourReset: string }
export type PlanQuota = FiveHourQuota & (
  { weeklyUnlimited?: false; weeklyRemaining: number; weeklyStart: string; weeklyReset: string }
  | { weeklyUnlimited: true; weeklyRemaining: null; weeklyStart: null; weeklyReset: null }
)
const percent = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100
// Official MiniMax CLI types and quota renderer define status 3 as unlimited.
// Only the weekly branch supports it here: a finite five-hour bucket is still
// mandatory. Counts need not be positive (general buckets can use percentages).
// https://github.com/MiniMax-AI/cli/blob/main/src/types/api.ts
// https://github.com/MiniMax-AI/cli/blob/main/src/output/quota-table.ts
export function normalizePlanQuota(payload:unknown,now=Date.now(),options:{model?:string;requireModelRow?:boolean}={}):PlanQuota|null {
  const root=record(payload)
  if(record(root?.base_resp)?.status_code!==0||!Array.isArray(root?.model_remains)) return null
  const all=root.model_remains.map(record),model=options.model??'MiniMax-M4'
  const exact=all.filter(row=>row?.model_name===model)
  const rows=exact.length?exact:options.requireModelRow?[]:all.filter(row=>row?.model_name==='general')
  if(rows.length!==1||!rows[0]) return null
  const row=rows[0],five=row.current_interval_remaining_percent,weekly=row.current_weekly_remaining_percent
  const fiveStatus=row.current_interval_status,weeklyStatus=row.current_weekly_status
  if(!percent(five)||fiveStatus!==undefined&&fiveStatus!==1&&fiveStatus!==2
    ||fiveStatus===2&&five!==0||weeklyStatus!==undefined&&weeklyStatus!==1&&weeklyStatus!==2&&weeklyStatus!==3) return null
  const date=(value:unknown)=>typeof value==='number'&&Number.isSafeInteger(value)&&value>0&&value<=8640000000000000?new Date(value).toISOString():''
  const fiveHourStart=date(row.start_time),fiveHourReset=date(row.end_time)
  if(!isCurrentQuotaWindow({startAt:fiveHourStart,resetAt:fiveHourReset},'fiveHour',now)) return null
  if(weeklyStatus===3) {
    // Do not invent weekly percentages or timestamps for a genuinely absent
    // limit. Five-hour status 3, including the official both-zero/no-plan
    // case, was rejected above and cannot admit through this weekly exception.
    return {checkedAt:nowIso(now),fiveHourRemaining:five,weeklyRemaining:null,fiveHourStart,fiveHourReset,
      weeklyStart:null,weeklyReset:null,weeklyUnlimited:true}
  }
  if(!percent(weekly)||weeklyStatus===2&&weekly!==0) return null
  const weeklyStart=date(row.weekly_start_time),weeklyReset=date(row.weekly_end_time)
  if(!isCurrentQuotaWindow({startAt:weeklyStart,resetAt:weeklyReset},'weekly',now)) return null
  // Preserve the exact existing limited-week object shape and field order.
  return {checkedAt:nowIso(now),fiveHourRemaining:five,weeklyRemaining:weekly,fiveHourStart,fiveHourReset,weeklyStart,weeklyReset}
}
export function quotaAdmission(quota:PlanQuota|null,lane:'maintenance'|'expansion',urgentMaintenance:boolean,fallbackDisabled:boolean,now=Date.now()):{allow:boolean;code:string;retryAfter:number;low:boolean} {
  const checked=quota?Date.parse(quota.checkedAt):NaN
  if(!quota||!Number.isFinite(checked)||checked>now||now-checked>30000||!percent(quota.fiveHourRemaining)
    ||!isCurrentQuotaWindow({startAt:quota.fiveHourStart,resetAt:quota.fiveHourReset},'fiveHour',now)
    ||(quota.weeklyUnlimited===true
      ?quota.weeklyRemaining!==null||quota.weeklyStart!==null||quota.weeklyReset!==null
      :!percent(quota.weeklyRemaining)||!isCurrentQuotaWindow({startAt:quota.weeklyStart,resetAt:quota.weeklyReset},'weekly',now))) return {allow:false,code:'quota_unknown',retryAfter:300,low:true}
  const minimum=quota.weeklyUnlimited===true?quota.fiveHourRemaining:Math.min(quota.fiveHourRemaining,quota.weeklyRemaining),floor=fallbackDisabled?0:5
  const reserve=lane==='expansion'&&urgentMaintenance?20:floor
  if(minimum<=reserve) {
    const reset=Date.parse(quota.weeklyUnlimited!==true&&quota.weeklyRemaining<=reserve?quota.weeklyReset:quota.fiveHourReset)
    return {allow:false,code:minimum<=floor?'quota_exhausted_or_overflow_margin':'maintenance_quota_reserved',retryAfter:Math.max(60,Math.ceil((reset-now)/1000)),low:true}
  }
  return {allow:true,code:'plan_quota_available',retryAfter:0,low:minimum<=10}
}
