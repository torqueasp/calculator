import type { CalculatorState, Operator } from '../types/calculator'

export const initialState: CalculatorState = {
  current: '0',
  previous: null,
  operator: null,
  overwrite: false,
  error: null,
}

export function add(a: number, b: number): number {
  return a + b
}

export function subtract(a: number, b: number): number {
  return a - b
}

export function multiply(a: number, b: number): number {
  return a * b
}

export function divide(a: number, b: number): number {
  if (b === 0) {
    throw new Error('Cannot divide by zero')
  }
  return a / b
}

function applyOperator(op: Operator, a: number, b: number): number {
  switch (op) {
    case '+':
      return add(a, b)
    case '-':
      return subtract(a, b)
    case '*':
      return multiply(a, b)
    case '/':
      return divide(a, b)
  }
}

function formatResult(value: number): string {
  if (!Number.isFinite(value)) {
    throw new Error('Result out of range')
  }

  const rounded = Number(value.toPrecision(12))
  return String(rounded)
}

function clearError(state: CalculatorState): CalculatorState {
  return state.error ? { ...state, error: null } : state
}

export function clearAll(): CalculatorState {
  return { ...initialState }
}

export function deleteLastDigit(state: CalculatorState): CalculatorState {
  if (state.error) {
    return clearAll()
  }

  if (state.overwrite) {
    return { ...state, current: '0', overwrite: false }
  }

  if (state.current.length <= 1 || state.current === '-0') {
    return { ...state, current: '0' }
  }

  if (state.current.length === 2 && state.current.startsWith('-')) {
    return { ...state, current: '0' }
  }

  return { ...state, current: state.current.slice(0, -1) }
}

export function inputDigit(
  state: CalculatorState,
  digit: string,
): CalculatorState {
  const base = clearError(state)

  if (base.overwrite) {
    return { ...base, current: digit, overwrite: false }
  }

  if (base.current === '0') {
    return { ...base, current: digit }
  }

  if (base.current === '-0') {
    return { ...base, current: `-${digit}` }
  }

  if (base.current.replace('-', '').replace('.', '').length >= 16) {
    return base
  }

  return { ...base, current: `${base.current}${digit}` }
}

export function inputDecimal(state: CalculatorState): CalculatorState {
  const base = clearError(state)

  if (base.overwrite) {
    return { ...base, current: '0.', overwrite: false }
  }

  if (base.current.includes('.')) {
    return base
  }

  return { ...base, current: `${base.current}.` }
}

export function toggleSign(state: CalculatorState): CalculatorState {
  if (state.error) {
    return state
  }

  if (state.current === '0') {
    return state
  }

  if (state.current.startsWith('-')) {
    return { ...state, current: state.current.slice(1), overwrite: false }
  }

  return { ...state, current: `-${state.current}`, overwrite: false }
}

export function percent(state: CalculatorState): CalculatorState {
  if (state.error) {
    return state
  }

  try {
    const value = Number(state.current) / 100
    return {
      ...state,
      current: formatResult(value),
      overwrite: true,
      error: null,
    }
  } catch {
    return { ...state, error: 'Error', overwrite: true }
  }
}

function evaluate(state: CalculatorState): CalculatorState {
  if (state.previous === null || state.operator === null) {
    return state
  }

  try {
    const left = Number(state.previous)
    const right = Number(state.current)
    const result = applyOperator(state.operator, left, right)

    return {
      current: formatResult(result),
      previous: null,
      operator: null,
      overwrite: true,
      error: null,
    }
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Error'
    return {
      ...initialState,
      error: message,
      overwrite: true,
    }
  }
}

export function setOperator(
  state: CalculatorState,
  operator: Operator,
): CalculatorState {
  if (state.error) {
    return {
      ...initialState,
      operator,
      previous: '0',
      current: '0',
      overwrite: true,
    }
  }

  if (state.previous !== null && state.operator && !state.overwrite) {
    const evaluated = evaluate(state)
    if (evaluated.error) {
      return evaluated
    }
    return {
      ...evaluated,
      previous: evaluated.current,
      operator,
      overwrite: true,
    }
  }

  return {
    ...state,
    previous: state.current,
    operator,
    overwrite: true,
    error: null,
  }
}

export function calculate(state: CalculatorState): CalculatorState {
  if (state.error) {
    return clearAll()
  }

  if (state.operator === null || state.previous === null) {
    return { ...state, overwrite: true }
  }

  return evaluate(state)
}

export function operatorSymbol(operator: Operator | null): string {
  if (!operator) {
    return ''
  }

  const symbols: Record<Operator, string> = {
    '+': '+',
    '-': '−',
    '*': '×',
    '/': '÷',
  }

  return symbols[operator]
}
