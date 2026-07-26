# Architecture

## Overview

The calculator separates UI from business logic. React components and hooks own presentation and interaction state. Pure functions in the calculator engine perform all math and state transitions.

## Data flow

```
User
  ↓
Calculator UI (Display + Keypad)
  ↓
State Manager (useCalculator hook)
  ↓
Calculator Engine (pure functions)
  ↓
Updated state
  ↓
Display
```

## Layers

### Calculator UI

- `Calculator` — shell layout
- `Display` — current input, operator, result / error
- `Keypad` — grid of buttons
- `Button` — reusable control with visual states

### State Manager

- `useCalculator` — holds current input, previous value, operator, result, error; dispatches actions to the engine
- `useKeyboard` — maps keyboard events to the same actions as buttons

### Calculator Engine

Pure module (`src/utils/calculator.ts`):

- `add`, `subtract`, `multiply`, `divide`
- `clearAll`, `deleteLastDigit`, `inputDigit`, `inputDecimal`, `toggleSign`, `percent`, `setOperator`, `calculate`
- Formatting helpers for display

No React imports in the engine. This keeps logic unit-testable with Vitest.

## State shape

| Field | Purpose |
|-------|---------|
| `current` | Current number being entered (string for precision of input) |
| `previous` | Left-hand operand after an operator is chosen |
| `operator` | Selected arithmetic operator, if any |
| `overwrite` | When true, next digit replaces `current` (after equals or operator) |
| `error` | Error message (e.g. division by zero), or null |

## Design rules

1. Components never compute arithmetic directly.
2. Engine functions are pure: `(state, action) => nextState`.
3. Keyboard and keypad share the same action handlers.
4. Errors are represented in state; the UI never throws for user input mistakes.
