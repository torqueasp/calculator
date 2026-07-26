import { useCallback, useState } from 'react'
import type { CalculatorState, Operator } from '../types/calculator'
import {
  calculate,
  clearAll,
  deleteLastDigit,
  initialState,
  inputDecimal,
  inputDigit,
  percent,
  setOperator,
  toggleSign,
} from '../utils/calculator'

export function useCalculator() {
  const [state, setState] = useState<CalculatorState>(initialState)

  const onDigit = useCallback((digit: string) => {
    setState((prev) => inputDigit(prev, digit))
  }, [])

  const onDecimal = useCallback(() => {
    setState((prev) => inputDecimal(prev))
  }, [])

  const onOperator = useCallback((operator: Operator) => {
    setState((prev) => setOperator(prev, operator))
  }, [])

  const onEquals = useCallback(() => {
    setState((prev) => calculate(prev))
  }, [])

  const onClear = useCallback(() => {
    setState(clearAll())
  }, [])

  const onDelete = useCallback(() => {
    setState((prev) => deleteLastDigit(prev))
  }, [])

  const onPercent = useCallback(() => {
    setState((prev) => percent(prev))
  }, [])

  const onToggleSign = useCallback(() => {
    setState((prev) => toggleSign(prev))
  }, [])

  return {
    state,
    onDigit,
    onDecimal,
    onOperator,
    onEquals,
    onClear,
    onDelete,
    onPercent,
    onToggleSign,
  }
}
