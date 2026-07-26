# Development Roadmap

Epic → Feature → Task breakdown mapped from user stories.

---

## Epic 1 — Perform Calculations

### US1 — Enter numbers

**Features:** Digit buttons; decimal input; negative values

**Tasks:**

- Create `Button` digit variant
- Implement `inputDigit`, `inputDecimal`, `toggleSign`
- Wire keypad `0–9` and `.`

### US2 — Arithmetic operators

**Features:** Operator buttons; operator state

**Tasks:**

- Add `+ − × ÷` buttons
- Implement `setOperator`
- Show selected operator on display

### US3 — See current input

**Features:** Display component

**Tasks:**

- Show current input
- Show current operator
- Truncate/format large values
- Error styling

### US4 — Equals / final result

**Features:** Equals action; calculate pipeline

**Tasks:**

- Add `=` button
- Implement `calculate()`
- Show final result
- Support chain after equals
- Handle ÷0 as error (no crash)

### US5 — Clear calculation

**Features:** Clear All; Delete last digit; Percent utility

**Tasks:**

- AC → `clearAll`
- ⌫ → `deleteLastDigit`
- `%` → `percent` (`n / 100`)
- Reset error state on AC

---

## Epic 2 — Usability

### US6 — Mobile

**Features:** Responsive layout per wireframe

**Tasks:**

- Desktop: centered, max-width 420px
- Tablet: width 90%
- Mobile: full width
- Touch-safe targets
- Same 4-column keypad key set on all breakpoints

### US7 — Keyboard support

**Features:** `useKeyboard` hook

**Tasks:**

- Map `0–9`, Enter, Backspace, Delete, `+ - * /`
- Keep keyboard actions in sync with button handlers

### US8 — Visual feedback

**Features:** Button interaction states

**Tasks:**

- Normal / Hover / Active / Disabled styles
- Focus indicators
- Brief press feedback

---

## Epic 3 — Quality

### US9 — Automated tests

**Features:** Vitest suite; CI

**Tasks:**

- Engine tests (ops, decimals, negatives, ÷0, AC/⌫, %)
- GitHub Actions: lint → test → build

### US10 — Clean documentation

**Features:** Docs set; README

**Tasks:**

- Keep `docs/` current
- README (purpose, install, commands, architecture, deploy, future)
- Tag `v1.0.0` after Vercel ship

---

## Scaffold (prerequisite)

- Vite + React + TypeScript
- Tailwind CSS, ESLint, Prettier, Vitest
- `docs/Architecture.md`
- Git init and first commit

---

## Post-v1 (after US1–10)

1. Calculation History
2. Themes
3. Advanced Keyboard Shortcuts
4. Scientific Calculator
5. PWA Support
6. Offline Mode
7. Currency Converter

---

## Feature branches

1. `feature/calculations` — Epic 1 / US1–5
2. `feature/usability` — Epic 2 / US6–8
3. `feature/quality` — Epic 3 / US9–10
