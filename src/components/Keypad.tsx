import type { KeypadKey, Operator } from '../types/calculator'
import { Button } from './Button'

const keys: KeypadKey[] = [
  { label: 'AC', ariaLabel: 'Clear all', variant: 'action', action: { type: 'clear' } },
  { label: '⌫', ariaLabel: 'Delete last digit', variant: 'action', action: { type: 'delete' } },
  { label: '%', ariaLabel: 'Percent', variant: 'action', action: { type: 'percent' } },
  { label: '÷', ariaLabel: 'Divide', variant: 'operator', action: { type: 'operator', value: '/' } },
  { label: '7', ariaLabel: '7', variant: 'digit', action: { type: 'digit', value: '7' } },
  { label: '8', ariaLabel: '8', variant: 'digit', action: { type: 'digit', value: '8' } },
  { label: '9', ariaLabel: '9', variant: 'digit', action: { type: 'digit', value: '9' } },
  { label: '×', ariaLabel: 'Multiply', variant: 'operator', action: { type: 'operator', value: '*' } },
  { label: '4', ariaLabel: '4', variant: 'digit', action: { type: 'digit', value: '4' } },
  { label: '5', ariaLabel: '5', variant: 'digit', action: { type: 'digit', value: '5' } },
  { label: '6', ariaLabel: '6', variant: 'digit', action: { type: 'digit', value: '6' } },
  { label: '−', ariaLabel: 'Subtract', variant: 'operator', action: { type: 'operator', value: '-' } },
  { label: '1', ariaLabel: '1', variant: 'digit', action: { type: 'digit', value: '1' } },
  { label: '2', ariaLabel: '2', variant: 'digit', action: { type: 'digit', value: '2' } },
  { label: '3', ariaLabel: '3', variant: 'digit', action: { type: 'digit', value: '3' } },
  { label: '+', ariaLabel: 'Add', variant: 'operator', action: { type: 'operator', value: '+' } },
  { label: '0', ariaLabel: '0', variant: 'digit', action: { type: 'digit', value: '0' }, span: 2 },
  { label: '.', ariaLabel: 'Decimal point', variant: 'digit', action: { type: 'decimal' } },
  { label: '=', ariaLabel: 'Equals', variant: 'equals', action: { type: 'equals' } },
]

interface KeypadProps {
  selectedOperator: Operator | null
  onDigit: (digit: string) => void
  onDecimal: () => void
  onOperator: (operator: Operator) => void
  onEquals: () => void
  onClear: () => void
  onDelete: () => void
  onPercent: () => void
}

export function Keypad({
  selectedOperator,
  onDigit,
  onDecimal,
  onOperator,
  onEquals,
  onClear,
  onDelete,
  onPercent,
}: KeypadProps) {
  const handleKey = (key: KeypadKey) => {
    switch (key.action.type) {
      case 'digit':
        onDigit(key.action.value)
        break
      case 'decimal':
        onDecimal()
        break
      case 'operator':
        onOperator(key.action.value)
        break
      case 'equals':
        onEquals()
        break
      case 'clear':
        onClear()
        break
      case 'delete':
        onDelete()
        break
      case 'percent':
        onPercent()
        break
    }
  }

  return (
    <div
      className="grid grid-cols-4 gap-3"
      role="group"
      aria-label="Calculator keypad"
    >
      {keys.map((key) => {
        const isActive =
          key.action.type === 'operator' &&
          selectedOperator === key.action.value

        return (
          <Button
            key={key.ariaLabel}
            label={key.label}
            ariaLabel={key.ariaLabel}
            variant={key.variant}
            span={key.span}
            active={isActive}
            onClick={() => handleKey(key)}
          />
        )
      })}
    </div>
  )
}
