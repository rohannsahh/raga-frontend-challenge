// Local + (placeholder) push notifications. Service worker is registered separately
// via vite-plugin-pwa's `registerSW`. Falls back gracefully when permission denied.

export type NotificationPayload = {
  title: string
  body: string
  icon?: string
  tag?: string
}

export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!('Notification' in window)) return 'denied'
  if (Notification.permission === 'granted') return 'granted'
  if (Notification.permission === 'denied') return 'denied'
  try {
    return await Notification.requestPermission()
  } catch {
    return 'denied'
  }
}

export async function sendLocalNotification(payload: NotificationPayload): Promise<boolean> {
  if (!('Notification' in window)) return false
  const perm = await requestNotificationPermission()
  if (perm !== 'granted') return false

  const opts: NotificationOptions = {
    body: payload.body,
    icon: payload.icon ?? '/favicon.svg',
    badge: '/favicon.svg',
    tag: payload.tag,
  }

  // Prefer service-worker-driven notifications (more reliable, supports actions)
  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.ready
      await reg.showNotification(payload.title, opts)
      return true
    } catch {
      /* fall through to direct */
    }
  }
  try {
    new Notification(payload.title, opts)
    return true
  } catch {
    return false
  }
}

export function scheduleNotification(payload: NotificationPayload, delayMs: number) {
  return window.setTimeout(() => {
    void sendLocalNotification(payload)
  }, delayMs)
}
