import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'

export interface ToggleOption<T extends string> {
  value: T
  label: string
  icon?: React.ReactNode
}

interface ToggleProps<T extends string> {
  value: T
  options: readonly ToggleOption<T>[]
  onChange: (v: T) => void
  className?: string
  ariaLabel?: string
}

export function Toggle<T extends string>({
  value,
  options,
  onChange,
  className,
  ariaLabel,
}: ToggleProps<T>) {
  const idx = options.findIndex((o) => o.value === value)
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        'relative inline-flex items-center rounded-full p-1 glass border border-white/10',
        className,
      )}
    >
      <motion.span
        aria-hidden
        className="absolute top-1 bottom-1 rounded-full bg-accent/15 shadow-glow"
        animate={{
          left: `calc(${idx} * (100% / ${options.length}) + 4px)`,
          width: `calc(100% / ${options.length} - 8px)`,
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
      />
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={cn(
              'relative z-10 inline-flex items-center gap-2 px-4 h-9 rounded-full text-xs font-medium',
              'transition-colors',
              active ? 'text-accent' : 'text-ink-muted hover:text-ink',
            )}
          >
            {o.icon}
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
