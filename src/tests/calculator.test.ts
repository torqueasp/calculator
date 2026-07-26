import { describe, expect, it } from 'vitest'
import {
  calculate,
  clearAll,
  deleteLastDigit,
  divide,
  initialState,
  inputDecimal,
  inputDigit,
  multiply,
  percent,
  setOperator,
  subtract,
  add,
  toggleSign,
} from '../utils/calculator'

function enter(state: typeof initialState, digits: string) {
  return digits.split('').reduce((acc, digit) => {
    if (digit === '.') {
      return inputDecimal(acc)
    }
    return inputDigit(acc, digit)
  }, state)
}

describe('arithmetic helpers', () => {
  it('adds 2 + 2', () => {
    expect(add(2, 2)).toBe(4)
  })

  it('multiplies 5 × 4', () => {
    expect(multiply(5, 4)).toBe(20)
  })

  it('subtracts and supports negatives', () => {
    expect(subtract(3, 8)).toBe(-5)
  })

  it('throws on divide by zero', () => {
    expect(() => divide(10, 0)).toThrow('Cannot divide by zero')
  })
})

describe('calculator state machine', () => {
  it('computes 2 + 2 =', () => {
    let state = enter(initialState, '2')
    state = setOperator(state, '+')
    state = enter(state, '2')
    state = calculate(state)
    expect(state.current).toBe('4')
    expect(state.error).toBeNull()
  })

  it('computes 5 × 4 =', () => {
    let state = enter(initialState, '5')
    state = setOperator(state, '*')
    state = enter(state, '4')
    state = calculate(state)
    expect(state.current).toBe('20')
  })

  it('handles divide by zero as error state', () => {
    let state = enter(initialState, '8')
    state = setOperator(state, '/')
    state = enter(state, '0')
    state = calculate(state)
    expect(state.error).toBe('Cannot divide by zero')
  })

  it('supports decimals', () => {
    let state = enter(initialState, '1.5')
    state = setOperator(state, '+')
    state = enter(state, '2.25')
    state = calculate(state)
    expect(state.current).toBe('3.75')
  })

  it('supports negative values via toggleSign', () => {
    let state = enter(initialState, '12')
    state = toggleSign(state)
    expect(state.current).toBe('-12')
    state = setOperator(state, '+')
    state = enter(state, '2')
    state = calculate(state)
    expect(state.current).toBe('-10')
  })

  it('clears with AC', () => {
    const dirty = setOperator(enter(initialState, '99'), '+')
    expect(dirty.previous).toBe('99')
    expect(clearAll()).toEqual(initialState)
  })

  it('deletes last digit', () => {
    let state = enter(initialState, '123')
    state = deleteLastDigit(state)
    expect(state.current).toBe('12')
  })

  it('applies percent as n / 100', () => {
    let state = enter(initialState, '50')
    state = percent(state)
    expect(state.current).toBe('0.5')
  })

  it('chains operations before equals', () => {
    let state = enter(initialState, '2')
    state = setOperator(state, '+')
    state = enter(state, '3')
    state = setOperator(state, '*')
    expect(state.previous).toBe('5')
    state = enter(state, '4')
    state = calculate(state)
    expect(state.current).toBe('20')
  })

  it('handles large values without crashing', () => {
    let state = enter(initialState, '999999999')
    state = setOperator(state, '*')
    state = enter(state, '999999999')
    state = calculate(state)
    expect(state.error).toBeNull()
    expect(Number(state.current)).toBeGreaterThan(0)
  })
})
