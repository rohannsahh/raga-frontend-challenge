import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  leadingIcon?: React.ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, leadingIcon, id, ...props }, ref) => {
    const inputId = id ?? props.name
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {leadingIcon && (
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-ink-dim">
              {leadingIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            aria-invalid={!!error}
            className={cn(
              'h-12 w-full rounded-xl bg-white/[0.03] text-ink placeholder:text-ink-dim',
              'border border-white/10 px-4 text-sm transition-all',
              'hover:border-white/20',
              'focus:outline-none focus:border-accent/60 focus:bg-white/[0.05]',
              'focus:shadow-[0_0_0_4px_rgba(0,245,212,0.08)]',
              leadingIcon && 'pl-10',
              error && 'border-accent-red/60 focus:border-accent-red/80',
              className,
            )}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1.5 text-xs text-accent-red" role="alert">
            {error}
          </p>
        )}
      </div>
    )
  },
)
Input.displayName = 'Input'
