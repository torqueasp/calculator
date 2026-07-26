import type { ButtonVariant } from '../types/calculator'

interface ButtonProps {
  label: string
  ariaLabel: string
  variant: ButtonVariant
  span?: 1 | 2
  active?: boolean
  disabled?: boolean
  onClick: () => void
}

const variantClasses: Record<ButtonVariant, string> = {
  digit:
    'bg-white text-slate-800 shadow-sm hover:bg-slate-50 active:bg-slate-100',
  operator:
    'bg-teal-600 text-white shadow-sm hover:bg-teal-500 active:bg-teal-700',
  action:
    'bg-slate-200 text-slate-700 shadow-sm hover:bg-slate-300 active:bg-slate-400',
  equals:
    'bg-amber-500 text-white shadow-sm hover:bg-amber-400 active:bg-amber-600',
}

export function Button({
  label,
  ariaLabel,
  variant,
  span = 1,
  active = false,
  disabled = false,
  onClick,
}: ButtonProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      className={[
        'min-h-14 touch-manipulation select-none rounded-2xl text-xl font-semibold transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2',
        'disabled:cursor-not-allowed disabled:opacity-40',
        'active:scale-[0.97]',
        span === 2 ? 'col-span-2' : 'col-span-1',
        variantClasses[variant],
        active ? 'ring-2 ring-teal-400 ring-offset-1' : '',
      ].join(' ')}
    >
      {label}
    </button>
  )
}
