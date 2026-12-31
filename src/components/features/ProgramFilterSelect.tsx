'use client'

import { RoundedSelect } from '@/components/ui/RoundedSelect'

export type ProgramFilterOption = [value: string, label: string]

// The native select still renders in the initial HTML. Send the public labels
// and values through Flight once, instead of a React element per institution.
export function ProgramFilterSelect({
  name, id = `program-${name}`, label, defaultValue, allLabel, options,
}: {
  name: string
  id?: string
  label: string
  defaultValue: string
  allLabel?: string
  options: ProgramFilterOption[]
}) {
  return <div className="field">
    <label htmlFor={id}>{label}</label>
    <RoundedSelect id={id} name={name} defaultValue={defaultValue}>
      {allLabel !== undefined && <option value="">{allLabel}</option>}
      {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
    </RoundedSelect>
  </div>
}
