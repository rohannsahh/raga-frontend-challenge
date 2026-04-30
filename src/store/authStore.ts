// Auth store — Zustand. Wraps Firebase when configured, falls back to a mock
// implementation when VITE_USE_MOCK_AUTH=true (or env vars are absent).
import { create } from 'zustand'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type User as FbUser,
} from 'firebase/auth'
import { auth, useMockAuth } from '@/lib/firebase'
import type { AppUser } from '@/types'

interface AuthState {
  user: AppUser | null
  initialized: boolean
  loading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  init: () => void
  clearError: () => void
}

const MOCK_KEY = 'medicore.mockUser'

function fbToApp(u: FbUser): AppUser {
  return {
    uid: u.uid,
    email: u.email,
    displayName: u.displayName,
    photoURL: u.photoURL,
  }
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  initialized: false,
  loading: false,
  error: null,

  init: () => {
    if (get().initialized) return
    if (useMockAuth) {
      const raw = localStorage.getItem(MOCK_KEY)
      set({
        user: raw ? (JSON.parse(raw) as AppUser) : null,
        initialized: true,
      })
      return
    }
    if (!auth) {
      set({ initialized: true })
      return
    }
    onAuthStateChanged(auth, (u) => {
      set({ user: u ? fbToApp(u) : null, initialized: true })
    })
  },

  login: async (email, password) => {
    set({ loading: true, error: null })
    try {
      if (useMockAuth || !auth) {
        // Demo creds: any email + password length >= 6
        if (!email || password.length < 6) {
          throw new Error('Invalid credentials. Password must be at least 6 characters.')
        }
        const user: AppUser = {
          uid: `mock-${btoa(email).slice(0, 8)}`,
          email,
          displayName: email.split('@')[0] ?? 'Demo User',
          photoURL: null,
        }
        localStorage.setItem(MOCK_KEY, JSON.stringify(user))
        await new Promise((r) => setTimeout(r, 600))
        set({ user, loading: false })
        return
      }
      const cred = await signInWithEmailAndPassword(auth, email, password)
      set({ user: fbToApp(cred.user), loading: false })
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Login failed'
      set({
        error: msg.replace('Firebase: ', '').replace(/\(auth\/[^)]+\)\.?/, '').trim() || msg,
        loading: false,
      })
      throw e
    }
  },

  signup: async (email, password) => {
    set({ loading: true, error: null })
    try {
      if (useMockAuth || !auth) {
        await get().login(email, password)
        return
      }
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      set({ user: fbToApp(cred.user), loading: false })
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Sign up failed'
      set({ error: msg, loading: false })
      throw e
    }
  },

  logout: async () => {
    if (useMockAuth || !auth) {
      localStorage.removeItem(MOCK_KEY)
      set({ user: null })
      return
    }
    await signOut(auth)
    set({ user: null })
  },

  clearError: () => set({ error: null }),
}))
