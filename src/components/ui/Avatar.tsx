import { cn } from '@/lib/cn'

interface AvatarProps {
  name: string
  size?: number
  className?: string
}

export function Avatar({ name, size = 36, className }: AvatarProps) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()

  // deterministic gradient angle from name hash
  const hash = Array.from(name).reduce((a, c) => a + c.charCodeAt(0), 0)
  const angle = hash % 360

  return (
    <div
      className={cn(
        'relative shrink-0 inline-flex items-center justify-center rounded-full font-semibold text-bg',
        'border border-white/10',
        className,
      )}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: `linear-gradient(${angle}deg, #00f5d4, #7b2fbe)`,
      }}
      aria-hidden
    >
      {initials || '·'}
    </div>
  )
}
