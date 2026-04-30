// Firebase initialisation. If env vars are missing or VITE_USE_MOCK_AUTH is true,
// auth becomes null and the auth store falls back to a local mock implementation.
import { initializeApp, type FirebaseApp } from 'firebase/app'
import {
  getAuth,
  browserLocalPersistence,
  setPersistence,
  type Auth,
} from 'firebase/auth'

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export const useMockAuth =
  import.meta.env.VITE_USE_MOCK_AUTH === 'true' || !config.apiKey

let app: FirebaseApp | null = null
let auth: Auth | null = null

if (!useMockAuth) {
  app = initializeApp(config)
  auth = getAuth(app)
  setPersistence(auth, browserLocalPersistence).catch(() => {
    /* fall back to default persistence */
  })
}

export { app, auth }
