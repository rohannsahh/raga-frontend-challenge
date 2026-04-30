import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AppNotification } from '@/types'
import type { ViewMode } from './patientStore'

interface UIState {
  sidebarCollapsed: boolean
  patientsView: ViewMode
  notifications: AppNotification[]
  notifPanelOpen: boolean
  toggleSidebar: () => void
  setPatientsView: (v: ViewMode) => void
  pushNotification: (n: Omit<AppNotification, 'id' | 'createdAt' | 'read'>) => void
  markAllRead: () => void
  removeNotification: (id: string) => void
  setNotifPanelOpen: (o: boolean) => void
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      patientsView: 'grid',
      notifications: [],
      notifPanelOpen: false,

      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setPatientsView: (v) => set({ patientsView: v }),

      pushNotification: (n) =>
        set((s) => ({
          notifications: [
            {
              ...n,
              id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              createdAt: Date.now(),
              read: false,
            },
            ...s.notifications,
          ].slice(0, 30),
        })),

      markAllRead: () =>
        set((s) => ({
          notifications: s.notifications.map((n) => ({ ...n, read: true })),
        })),

      removeNotification: (id) =>
        set((s) => ({ notifications: s.notifications.filter((n) => n.id !== id) })),

      setNotifPanelOpen: (o) => set({ notifPanelOpen: o }),
    }),
    {
      name: 'medicore.ui',
      partialize: (s) => ({
        sidebarCollapsed: s.sidebarCollapsed,
        patientsView: s.patientsView,
      }),
    },
  ),
)
