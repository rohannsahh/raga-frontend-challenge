import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useUIStore } from '@/store/uiStore'
import { cn } from '@/lib/cn'
import { useLocation } from 'react-router-dom'

const TITLES: Record<string, { eyebrow: string; title: string }> = {
  '/dashboard': { eyebrow: 'Overview', title: 'Operational Dashboard' },
  '/analytics': { eyebrow: 'Insights', title: 'Analytics & KPIs' },
  '/patients': { eyebrow: 'Care Team', title: 'Patient Registry' },
}

export function TopBar() {
  const { notifications, notifPanelOpen, setNotifPanelOpen, markAllRead, removeNotification } =
    useUIStore()
  const location = useLocation()
  const meta = TITLES[location.pathname] ?? { eyebrow: 'Workspace', title: 'MediCore' }
  const unread = notifications.filter((n) => !n.read).length
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!notifPanelOpen) return
    const onClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setNotifPanelOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNotifPanelOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [notifPanelOpen, setNotifPanelOpen])

  return (
    <header className="sticky top-0 z-40 h-[68px] glass-strong border-b border-white/[0.06] flex items-center px-6 gap-6">
      <div className="flex-1 min-w-0">
        <div className="text-[10px] uppercase tracking-[0.24em] text-ink-dim">{meta.eyebrow}</div>
        <h1 className="font-display text-lg font-semibold text-ink truncate">{meta.title}</h1>
      </div>

      <div className="hidden md:flex items-center gap-2 h-10 px-3 w-72 rounded-full glass border border-white/10 text-ink-muted">
        <SearchIcon className="h-4 w-4" />
        <input
          aria-label="Global search"
          placeholder="Search patients, reports…"
          className="bg-transparent flex-1 outline-none text-sm placeholder:text-ink-dim"
        />
        <kbd className="text-[10px] font-mono text-ink-dim border border-white/10 rounded px-1.5 py-0.5">
          ⌘K
        </kbd>
      </div>

      <div className="relative" ref={panelRef}>
        <button
          onClick={() => {
            setNotifPanelOpen(!notifPanelOpen)
            if (!notifPanelOpen) markAllRead()
          }}
          aria-label={`Notifications (${unread} unread)`}
          className={cn(
            'relative grid place-items-center w-10 h-10 rounded-full glass border border-white/10',
            'text-ink-muted hover:text-accent transition-colors',
          )}
        >
          <BellIcon className="h-4.5 w-4.5" />
          {unread > 0 && (
            <span className="absolute -top-0.5 -right-0.5 grid place-items-center w-4 h-4 rounded-full bg-accent text-bg text-[10px] font-bold shadow-glow">
              {unread}
            </span>
          )}
        </button>

        <AnimatePresence>
          {notifPanelOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-12 w-80 rounded-2xl shadow-glass overflow-hidden z-50 border border-white/10"
              style={{
                background: 'linear-gradient(180deg, #14141d 0%, #0e0e16 100%)',
                boxShadow:
                  '0 24px 60px -12px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04)',
              }}
            >
              <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                  Notifications
                </span>
                <span className="text-[10px] text-ink-dim font-mono">{notifications.length}</span>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-sm text-ink-dim">
                    You're all caught up.
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className="group px-4 py-3 hover:bg-white/[0.03] border-b border-white/[0.04] last:border-0 flex gap-3"
                    >
                      <span
                        className={cn(
                          'mt-1.5 h-2 w-2 rounded-full shrink-0',
                          n.type === 'critical' && 'bg-accent-red',
                          n.type === 'warning' && 'bg-accent-amber',
                          n.type === 'success' && 'bg-accent',
                          n.type === 'info' && 'bg-accent-violet',
                        )}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-ink font-medium">{n.title}</div>
                        <div className="text-xs text-ink-muted line-clamp-2">{n.body}</div>
                        <div className="text-[10px] text-ink-dim mt-1 font-mono">
                          {new Date(n.createdAt).toLocaleTimeString()}
                        </div>
                      </div>
                      <button
                        onClick={() => removeNotification(n.id)}
                        className="opacity-0 group-hover:opacity-100 text-ink-dim hover:text-accent-red text-xs transition-opacity"
                        aria-label="Dismiss"
                      >
                        ✕
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  )
}
function BellIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 21a2 2 0 0 0 4 0" strokeLinecap="round" />
    </svg>
  )
}
