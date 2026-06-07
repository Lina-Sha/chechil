import type { InputHTMLAttributes } from 'react'

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
}

export function Checkbox({ label, checked, disabled, id, className = '', ...props }: CheckboxProps) {
  const checkboxId = id ?? label.toLowerCase().replace(/\s+/g, '-')

  return (
    <label
      htmlFor={checkboxId}
      className={[
        'inline-flex cursor-pointer items-center gap-3 select-none',
        disabled && 'cursor-not-allowed opacity-50',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
        <input
          type="checkbox"
          id={checkboxId}
          checked={checked}
          disabled={disabled}
          className="peer sr-only"
          {...props}
        />
        <span
          className={[
            'flex h-5 w-5 items-center justify-center rounded-md border-2 transition-all duration-200',
            'border-slate-300 bg-white',
            'peer-checked:border-indigo-600 peer-checked:bg-indigo-600',
            'peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-indigo-500',
            'peer-disabled:border-slate-200 peer-disabled:bg-slate-100',
          ].join(' ')}
        >
          <svg
            className={`h-3 w-3 text-white transition-opacity duration-150 ${checked ? 'opacity-100' : 'opacity-0'}`}
            viewBox="0 0 12 10"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1 5.5L4.5 9L11 1.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
      <span className={`text-sm font-medium ${disabled ? 'text-slate-400' : 'text-slate-700'}`}>
        {label}
      </span>
    </label>
  )
}
