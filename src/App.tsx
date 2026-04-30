import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from '@/router/ProtectedRoute'
import { AppShell } from '@/components/layout/AppShell'
import { useAuthStore } from '@/store/authStore'
import { requestNotificationPermission } from '@/lib/notifications'

// Code-split each page for better initial bundle
const LoginPage = lazy(() => import('@/pages/Login').then((m) => ({ default: m.LoginPage })))
const DashboardPage = lazy(() =>
  import('@/pages/Dashboard').then((m) => ({ default: m.DashboardPage })),
)
const AnalyticsPage = lazy(() =>
  import('@/pages/Analytics').then((m) => ({ default: m.AnalyticsPage })),
)
const PatientsPage = lazy(() =>
  import('@/pages/Patients').then((m) => ({ default: m.PatientsPage })),
)

function PageFallback() {
  return (
    <div className="grid place-items-center min-h-[60vh]">
      <div className="h-7 w-7 rounded-full border-2 border-accent border-t-transparent animate-spin" />
    </div>
  )
}

export function App() {
  const init = useAuthStore((s) => s.init)

  useEffect(() => {
    init()
    // Politely request notification permission on first mount (used by SW)
    void requestNotificationPermission()
  }, [init])

  return (
    <BrowserRouter>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/patients" element={<PatientsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
