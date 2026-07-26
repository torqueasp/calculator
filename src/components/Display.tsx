import { formatDisplay } from '../utils/format'
import { operatorSymbol } from '../utils/calculator'
import type { Operator } from '../types/calculator'

interface DisplayProps {
  current: string
  operator: Operator | null
  previous: string | null
  error: string | null
}

export function Display({ current, operator, previous, error }: DisplayProps) {
  const expression =
    previous !== null && operator
      ? `${formatDisplay(previous)} ${operatorSymbol(operator)}`
      : ''

  return (
    <div
      className="mb-4 rounded-2xl bg-slate-900 px-5 py-6 text-right shadow-inner"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="min-h-6 text-sm font-medium tracking-wide text-slate-400">
        {error ? 'Error' : expression || '\u00A0'}
      </div>
      <div
        className={`mt-1 break-all font-semibold tabular-nums tracking-tight ${
          error ? 'text-2xl text-rose-300' : 'text-4xl text-white'
        }`}
      >
        {error ?? formatDisplay(current)}
      </div>
    </div>
  )
}
