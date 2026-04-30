import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

type Tone = 'default' | 'success' | 'warning' | 'critical' | 'violet'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone
}

const tones: Record<Tone, string> = {
  default: 'bg-white/[0.06] text-ink-muted border-white/10',
  success: 'bg-accent/10 text-accent border-accent/30',
  warning: 'bg-accent-amber/10 text-accent-amber border-accent-amber/30',
  critical: 'bg-accent-red/10 text-accent-red border-accent-red/30',
  violet: 'bg-accent-violet/15 text-accent-violet border-accent-violet/30',
}

export function Badge({ className, tone = 'default', children, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        'tracking-wide',
        tones[tone],
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  )
}
