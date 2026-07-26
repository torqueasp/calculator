import { useCalculator } from '../hooks/useCalculator'
import { useKeyboard } from '../hooks/useKeyboard'
import { Display } from './Display'
import { Keypad } from './Keypad'

export function Calculator() {
  const {
    state,
    onDigit,
    onDecimal,
    onOperator,
    onEquals,
    onClear,
    onDelete,
    onPercent,
  } = useCalculator()

  useKeyboard({
    onDigit,
    onDecimal,
    onOperator,
    onEquals,
    onClear,
    onDelete,
  })

  return (
    <section
      aria-label="Calculator"
      className="w-full rounded-3xl border border-slate-200/80 bg-slate-100/90 p-4 shadow-xl shadow-slate-300/40 backdrop-blur sm:p-5"
    >
      <Display
        current={state.current}
        operator={state.operator}
        previous={state.previous}
        error={state.error}
      />
      <Keypad
        selectedOperator={state.operator}
        onDigit={onDigit}
        onDecimal={onDecimal}
        onOperator={onOperator}
        onEquals={onEquals}
        onClear={onClear}
        onDelete={onDelete}
        onPercent={onPercent}
      />
    </section>
  )
}
