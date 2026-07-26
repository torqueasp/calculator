const MAX_DISPLAY_LENGTH = 14

export function formatDisplay(value: string): string {
  if (!value) {
    return '0'
  }

  if (value.length <= MAX_DISPLAY_LENGTH) {
    return value
  }

  const numeric = Number(value)
  if (!Number.isFinite(numeric)) {
    return value.slice(0, MAX_DISPLAY_LENGTH)
  }

  return numeric.toExponential(6)
}
