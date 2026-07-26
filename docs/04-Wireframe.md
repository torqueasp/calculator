# Calculator Wireframe

## Desktop Layout

```
+-----------------------------+
|                      1234.56 |
+-----------------------------+
| AC | ⌫ | % | ÷ |
+----+----+----+----+
| 7  | 8  | 9  | × |
+----+----+----+----+
| 4  | 5  | 6  | - |
+----+----+----+----+
| 1  | 2  | 3  | + |
+----+----+----+----+
| 0      | . | = |
+-----------------------------+
```

---

## Mobile Layout

```
+------------------+
|          123.45  |
+------------------+
| AC | ⌫ | ÷ |
| 7  | 8 | 9 |
| 4  | 5 | 6 |
| 1  | 2 | 3 |
| 0  | . | = |
+------------------+
```

**Implementation note:** Mobile ships the same key set as desktop (including `%`, `×`, `−`, `+`) on a full-width 4-column grid so all operators remain available. Comfortable touch targets (≥44px).

---

## UI Components

### Display

Shows:

- Current input
- Operator
- Result

### Keypad

Contains:

- Numbers
- Operators
- Utility buttons (AC, ⌫, %)

### Buttons

States:

- Normal
- Hover
- Active
- Disabled (if applicable)

---

## Responsive Behavior

### Desktop

- Center aligned calculator
- Maximum width: 420px

### Tablet

- Width: 90%

### Mobile

- Full width with comfortable touch targets

---

## Theme

### Version 1

- Light Theme

### Future

- Dark Theme
- Custom Themes
