import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useUIStore } from '@/store/uiStore'
import { useAuthStore } from '@/store/authStore'
import { Avatar } from '@/components/ui/Avatar'
import { cn } from '@/lib/cn'

const NAV = [
  { to: '/dashboard', label: 'Dashboard', icon: DashIcon },
  { to: '/analytics', label: 'Analytics', icon: ChartIcon },
  { to: '/patients', label: 'Patients', icon: UsersIcon },
] as const

export function Sidebar() {
  const collapsed = useUIStore((s) => s.sidebarCollapsed)
  const toggle = useUIStore((s) => s.toggleSidebar)
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const location = useLocation()

  return (
    <aside
      className={cn(
        'sticky top-0 z-30 h-dvh shrink-0 glass-strong border-r border-white/[0.06]',
        'flex flex-col transition-[width] duration-500',
        collapsed ? 'w-[72px]' : 'w-[260px]',
      )}
      style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 h-[68px] border-b border-white/[0.06]">
        <div className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent-violet shadow-glow">
          <span className="text-bg font-bold">+</span>
        </div>
        {!collapsed && (
          <div className="leading-tight">
            <div className="font-display font-bold tracking-tight text-ink">MediCore</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-ink-dim">
              Healthcare OS
            </div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-5 space-y-1">
        {NAV.map((item) => {
          const Icon = item.icon
          const active = location.pathname.startsWith(item.to)
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={cn(
                'group relative flex items-center gap-3 h-11 rounded-xl px-3',
                'text-sm font-medium transition-colors',
                active
                  ? 'text-accent bg-accent/[0.08]'
                  : 'text-ink-muted hover:text-ink hover:bg-white/[0.03]',
              )}
            >
              {active && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-accent shadow-glow"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <Icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          )
        })}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={toggle}
        className="mx-3 mb-3 h-9 rounded-lg text-ink-dim hover:text-ink hover:bg-white/[0.04] text-xs flex items-center justify-center gap-2 transition-colors"
        aria-label="Toggle sidebar"
      >
        <span className={cn('transition-transform', collapsed && 'rotate-180')}>‹</span>
        {!collapsed && <span>Collapse</span>}
      </button>

      {/* User */}
      <div className="border-t border-white/[0.06] p-3">
        <div className="flex items-center gap-3">
          <Avatar name={user?.displayName || user?.email || 'User'} size={36} />
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm text-ink">
                {user?.displayName || user?.email?.split('@')[0]}
              </div>
              <div className="truncate text-[10px] uppercase tracking-[0.2em] text-ink-dim">
                {user?.email}
              </div>
            </div>
          )}
          {!collapsed && (
            <button
              onClick={() => void logout()}
              className="text-ink-dim hover:text-accent-red transition-colors p-1.5"
              aria-label="Logout"
              title="Logout"
            >
              <LogoutIcon className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  )
}

// --- icons ---
function DashIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="3" y="3" width="7" height="9" rx="2" />
      <rect x="14" y="3" width="7" height="5" rx="2" />
      <rect x="14" y="12" width="7" height="9" rx="2" />
      <rect x="3" y="16" width="7" height="5" rx="2" />
    </svg>
  )
}
function ChartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M3 3v18h18" strokeLinecap="round" />
      <path d="M7 14l4-5 3 3 5-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function UsersIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2 21c0-4 3-7 7-7s7 3 7 7" strokeLinecap="round" />
      <circle cx="17" cy="6" r="2.5" />
      <path d="M22 16c0-3-2-5-5-5" strokeLinecap="round" />
    </svg>
  )
}
function LogoutIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M9 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h4" strokeLinecap="round" />
      <path d="M16 17l5-5-5-5M21 12H10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
