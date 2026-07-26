import { useEffect } from 'react'
import type { Operator } from '../types/calculator'

interface KeyboardHandlers {
  onDigit: (digit: string) => void
  onDecimal: () => void
  onOperator: (operator: Operator) => void
  onEquals: () => void
  onClear: () => void
  onDelete: () => void
}

export function useKeyboard({
  onDigit,
  onDecimal,
  onOperator,
  onEquals,
  onClear,
  onDelete,
}: KeyboardHandlers) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const { key } = event

      if (key >= '0' && key <= '9') {
        event.preventDefault()
        onDigit(key)
        return
      }

      if (key === '.') {
        event.preventDefault()
        onDecimal()
        return
      }

      if (key === '+' || key === '-' || key === '*' || key === '/') {
        event.preventDefault()
        onOperator(key)
        return
      }

      if (key === 'Enter' || key === '=') {
        event.preventDefault()
        onEquals()
        return
      }

      if (key === 'Backspace' || key === 'Delete') {
        event.preventDefault()
        onDelete()
        return
      }

      if (key === 'Escape') {
        event.preventDefault()
        onClear()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onDigit, onDecimal, onOperator, onEquals, onClear, onDelete])
}
