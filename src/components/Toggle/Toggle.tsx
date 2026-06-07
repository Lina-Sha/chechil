import type { ButtonHTMLAttributes } from 'react'

export interface ToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked: boolean
  onChange?: (checked: boolean) => void
  label?: string
}

export function Toggle({
  checked,
  onChange,
  label,
  disabled,
  id,
  className = '',
  ...props
}: ToggleProps) {
  const toggleId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <button
        type="button"
        role="switch"
        id={toggleId}
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange?.(!checked)}
        className={[
          'relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full transition-colors duration-200',
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500',
          checked ? 'bg-indigo-600' : 'bg-slate-200',
          disabled && 'cursor-not-allowed opacity-50',
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      >
        <span
          className={[
            'pointer-events-none inline-block h-5 w-5 translate-y-1 rounded-full bg-white shadow-sm transition-transform duration-200',
            checked ? 'translate-x-6' : 'translate-x-1',
          ].join(' ')}
        />
      </button>
      {label && (
        <label
          htmlFor={toggleId}
          className={`text-sm font-medium ${disabled ? 'text-slate-400' : 'text-slate-700'}`}
        >
          {label}
        </label>
      )}
    </div>
  )
}
