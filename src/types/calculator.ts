export type Operator = '+' | '-' | '*' | '/'

export interface CalculatorState {
  current: string
  previous: string | null
  operator: Operator | null
  overwrite: boolean
  error: string | null
}

export type ButtonVariant = 'digit' | 'operator' | 'action' | 'equals'

export interface KeypadKey {
  label: string
  ariaLabel: string
  variant: ButtonVariant
  action:
    | { type: 'digit'; value: string }
    | { type: 'decimal' }
    | { type: 'operator'; value: Operator }
    | { type: 'equals' }
    | { type: 'clear' }
    | { type: 'delete' }
    | { type: 'percent' }
  span?: 1 | 2
}
