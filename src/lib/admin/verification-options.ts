import { verificationOptionsSchema } from './executor-contract'
import { MANUAL_VERIFICATION_MODEL, type VerificationRequest } from './types'

function currentVerificationModel(model: VerificationRequest['model']): boolean {
  return model === undefined || model === 'configured' || model === MANUAL_VERIFICATION_MODEL
}

const newVerificationOptionsSchema = verificationOptionsSchema.refine(request => currentVerificationModel(request.model), {
  message: 'New verification runs require MiniMax-M4', path: ['model'],
})

export function parseVerificationRequest(value: unknown): VerificationRequest { return newVerificationOptionsSchema.parse(value) }

/** The command surface chooses typed scope, never an executable or shell fragment. */
export function buildVerificationArguments(request: VerificationRequest, useCcSwitch: boolean): string[] {
  if (!currentVerificationModel(request.model)) throw new Error('New verification runs require MiniMax-M4')
  const args = useCcSwitch ? ['--use-ccswitch', '--quota-guard'] : ['--quota-guard']
  if (request.collection !== 'all') args.push('--collection', request.collection)
  if (request.mode === 'full') args.push('--all')
  else args.push('--limit', String(request.limit ?? 20))
  // The native verifier admits at most four workers and reduces concurrency
  // when quota is low. Full runs use that supported ceiling; samples stay small.
  args.push('--concurrency', request.mode === 'full' ? '4' : '2', '--batch-size', '2')
  args.push('--model', MANUAL_VERIFICATION_MODEL, '--thinking', 'adaptive')
  if (request.effort && request.effort !== 'default') args.push('--effort', request.effort)
  return args
}
