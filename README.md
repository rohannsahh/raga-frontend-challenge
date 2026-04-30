# MediCore — B2B Healthcare SaaS UI

> **Frontend Developer Assignment** — A production-grade B2B healthcare platform demonstrating authentication, real-time dashboards, patient management with switchable Grid/List views, and Service Worker–powered notifications.
>
> **Stack:** React 19 · TypeScript · Vite 8 · Zustand · Firebase Auth · Tailwind CSS 3 · Framer Motion · Recharts · vite-plugin-pwa
>
> **Visual identity:** Cyber / Technical — dark canvas (`#0a0a0f`), neon teal (`#00f5d4`) + violet (`#7b2fbe`) accents, glassmorphism, SVG noise overlay, fluid `clamp()` typography.

---

## Table of contents
1. [Quick start](#quick-start)
2. [Demo credentials](#demo-credentials)
3. [Project description](#project-description)
4. [Assignment requirements — coverage map](#assignment-requirements--coverage-map)
5. [Firebase Authentication](#1-firebase-authentication)
6. [State Management (Zustand)](#2-state-management-zustand)
7. [Notifications & Service Worker](#3-notifications--service-worker)
8. [UI / UX & Responsiveness](#4-ui--ux--responsiveness)
9. [Pages & features](#pages--features)
10. [Folder structure](#folder-structure)
11. [Architecture decisions](#architecture-decisions)
12. [Deployment (Vercel)](#deployment-vercel)
13. [Scripts](#scripts)

---

## Quick start

```bash
npm install --legacy-peer-deps
npm run dev
```

Open http://localhost:5173. The app ships with `VITE_USE_MOCK_AUTH=true`, so no Firebase project is required for the demo.

### Production build (required for Service Worker testing)

```bash
npm run build
npm run preview
```

> The Service Worker only registers in **production builds**. Use `preview` to test push/local notifications end-to-end.

---

## Demo credentials

| Field | Value |
|---|---|
| Email | `demo@medicore.health` (any valid email works) |
| Password | `password123` (any password ≥ 6 chars works) |

The login form is pre-filled. Just click **Sign in**.

---

## Project description

MediCore is a B2B healthcare SaaS frontend designed for clinical operations teams. It centralizes patient records, real-time admissions telemetry, and departmental analytics behind a single authenticated workspace.

### Core capabilities
- **Secure authentication** via Firebase Email/Password with session persistence and a mock-auth fallback for demos
- **Operational dashboard** with animated KPIs, 12-month admissions trend, and live activity feed
- **Cross-functional analytics** — area, bar, and pie visualizations of patient flow, departmental load, and status distribution
- **Patient management** — 36 seeded patient records with debounced search, multi-faceted filters, sortable columns, switchable Grid ↔ List view, and a slide-in detail drawer
- **Service Worker–driven notifications** — three live use cases plus an in-app notification center
- **Premium motion design** — staggered entrance, animated counters, sliding view toggles, page transitions, hover lifts

### Design philosophy
The Cyber / Technical aesthetic was selected from the [premium-frontend-ui skill](https://github.com/github/awesome-copilot/blob/main/skills/premium-frontend-ui/SKILL.md):
- Dark canvas with neon teal + violet brand accents
- Glassmorphism panels (`backdrop-filter: blur`)
- Procedural SVG noise overlay (opacity 0.035, mix-blend-mode overlay) for atmospheric grain
- Ambient radial gradients + grid background
- Fluid typography with `clamp()` for hero text
- Composited-only animations (`transform` / `opacity`) for 60fps on low-end hardware
- Full `prefers-reduced-motion` support

---

## Assignment requirements — coverage map

| § | Requirement | Status | Files |
|---|---|---|---|
| 1 | React + TypeScript + Vite | ✅ | `package.json`, `vite.config.ts` |
| 1 | Firebase Authentication | ✅ | `src/lib/firebase.ts`, `src/store/authStore.ts` |
| 1 | Login form (validation, error, loading) | ✅ | `src/pages/Login.tsx` |
| 1 | Protected routes | ✅ | `src/router/ProtectedRoute.tsx` |
| 2 | Dashboard with stats & charts | ✅ | `src/pages/Dashboard.tsx` |
| 2 | Analytics with multiple chart types | ✅ | `src/pages/Analytics.tsx` |
| 3 | Patients page | ✅ | `src/pages/Patients.tsx` |
| 3 | Grid / List toggle | ✅ | `src/components/ui/Toggle.tsx` |
| 3 | Debounced search | ✅ | `src/pages/Patients.tsx` |
| 3 | Status / department filters | ✅ | `src/pages/Patients.tsx` |
| 3 | Sortable columns | ✅ | `src/components/shared/PatientList.tsx` |
| 3 | Patient detail drawer | ✅ | `src/components/shared/PatientDrawer.tsx` |
| 4 | Service Worker | ✅ | `vite.config.ts` (VitePWA) → emits `dist/sw.js`, registered in `src/main.tsx` |
| 4 | Push / local notifications | ✅ | `src/lib/notifications.ts` |
| 4 | Working notification use cases | ✅ | 3 — see [Notifications](#3-notifications--service-worker) |
| 5 | State management (Zustand) | ✅ | 3 stores in `src/store/` |
| 5 | Cross-page data flow | ✅ | See [State Management](#2-state-management-zustand) |
| — | Responsive design | ✅ | Tailwind breakpoints across all pages |
| — | UI/UX polish | ✅ | Premium-frontend-ui skill applied |
| — | Code splitting | ✅ | `React.lazy` per route in `src/App.tsx` |
| — | Production build passing | ✅ | `npm run build` succeeds, type-check clean |
| — | Vercel deployment config | ✅ | `vercel.json` |
| — | README with setup | ✅ | This file |

---

## 1. Firebase Authentication

### Implementation

`src/lib/firebase.ts` — initializes the Firebase app and exports the `auth` instance, reading config from `import.meta.env.VITE_FIREBASE_*`. Initialization is **skipped** when `VITE_USE_MOCK_AUTH=true`, allowing the demo to run without credentials.

`src/store/authStore.ts` — Zustand store wrapping the real Firebase v10 SDK:

| Action | Firebase API |
|---|---|
| `login(email, password)` | `signInWithEmailAndPassword(auth, email, password)` |
| `signup(email, password)` | `createUserWithEmailAndPassword(auth, email, password)` |
| `logout()` | `signOut(auth)` |
| `init()` | `onAuthStateChanged(auth, callback)` for session persistence |

### Validation, error & loading states

`src/pages/Login.tsx` implements:

- **Field-level validation** — email regex + password ≥ 6 characters
- **Error display** — Firebase error codes (`auth/invalid-credential`, `auth/user-not-found`, etc.) mapped to friendly messages
- **Loading state** — Button shows a spinner; form is disabled during the request
- **Shake-on-error animation** — entire form `motion.div` shakes via `useAnimationControls`
- **Inline clearing** — error banner dismisses as the user types
- **Auto-redirect** — `useEffect` watches `user`; navigates to `/dashboard` on success

### Switching to real Firebase

1. Open `.env` (copy from `.env.example` if missing)
2. Set `VITE_USE_MOCK_AUTH=false`
3. Fill in the 6 `VITE_FIREBASE_*` values from your Firebase Console (Project Settings → General → Your apps → SDK setup and configuration)
4. In Firebase Console → **Authentication** → **Sign-in method**, enable **Email/Password**
5. Restart `npm run dev`

```env
VITE_USE_MOCK_AUTH=false
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=1:...
```

---

## 2. State Management (Zustand)

Three domain-scoped stores manage all data flow across pages and modules:

### `authStore` — `src/store/authStore.ts`

```ts
{ user, loading, error, initialized,
  init, login, signup, logout, clearError }
```

**Consumed by:** Login, ProtectedRoute, Sidebar (logout button), App (init on mount).

### `patientStore` — `src/store/patientStore.ts`

```ts
{ patients, search, statusFilter, departmentFilter,
  sortKey, sortDir, selectedId,
  filtered(), addPatient, selectPatient, setSort,
  setSearch, setStatusFilter, setDepartmentFilter }
```

The `filtered()` selector method composes `search → status filter → department filter → sort` into a single derived list, recomputed on each render of consumers.

**Consumed by:** Patients page, PatientList, PatientCard, PatientDrawer, TopBar (global search).

### `uiStore` — `src/store/uiStore.ts`

```ts
{ sidebarCollapsed, patientsView ('grid' | 'list'),
  notifications[], unreadCount,
  toggleSidebar, setPatientsView,
  pushNotification, markAllRead, removeNotification }
```

Persisted to `localStorage` (key `medicore.ui`) via Zustand's `persist` middleware. Only `sidebarCollapsed` and `patientsView` are persisted (`partialize`); notifications stay in-memory.

**Consumed by:** Sidebar, TopBar (notification bell), Patients (view toggle), Dashboard / Login / Patients (firing in-app toasts).

### Cross-page data flow examples

| Trigger | Path |
|---|---|
| User logs in | Login → `authStore.login()` → ProtectedRoute reads `user` → grants `/dashboard` access → Sidebar shows user info |
| Global search typed in TopBar | TopBar input → `patientStore.setSearch()` → Patients page re-renders via `filtered()` selector |
| Dashboard auto-notification fires | `setTimeout` 5s → `sendLocalNotification` (SW) **and** `uiStore.pushNotification()` → TopBar bell badge increments |
| Sidebar collapsed | Sidebar → `uiStore.toggleSidebar()` → AppShell adjusts grid → **persists across reload** |
| Add Patient clicked | Patients → `patientStore.addPatient()` → list re-sorts → `pushNotification()` → bell updates → SW notification fires |

---

## 3. Notifications & Service Worker

### Service Worker

The SW is **generated at build time** by [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) using Workbox. There is no hand-written `sw.js` in `src/` — that is the recommended frontend pattern.

| Step | Where |
|---|---|
| 1. Plugin config | `vite.config.ts` — `VitePWA({ registerType: 'autoUpdate', workbox: { globPatterns } })` |
| 2. SW generated | `dist/sw.js` + `dist/workbox-*.js` (output of `npm run build`) |
| 3. SW registered | `src/main.tsx` — `registerSW({ immediate: true })` from `virtual:pwa-register` |
| 4. Permission requested | `src/App.tsx` — `requestNotificationPermission()` on app mount |
| 5. Notifications dispatched | `src/lib/notifications.ts` — `navigator.serviceWorker.ready` → `reg.showNotification()` |

The `manifest.webmanifest` is also generated by the plugin (theme color `#0a0a0f`, standalone display, maskable icon).

### Three working notification use cases

1. **Dashboard auto-fire** — 5 seconds after Dashboard mount, fires an OS-level system notification (*"Upcoming appointment"*) **and** an in-app toast via `uiStore.pushNotification()`. See `src/pages/Dashboard.tsx`.
2. **Patients → Add Patient** — clicking the **+ Add Patient** button fires an OS notification (*"New patient admitted"*) plus an in-app toast. See `src/pages/Patients.tsx`.
3. **Login success** — after successful sign-in, fires an in-app toast (*"Welcome back, signed in as ..."*) via `uiStore`. See `src/pages/Login.tsx`.

Plus an **in-app notification center** — bell icon in `src/components/layout/TopBar.tsx` with unread badge, dropdown panel, and "Mark all read" action.

### Manual test procedure

```bash
npm run build
npm run preview
```

1. Open the preview URL (typically `http://localhost:4173`)
2. Sign in with the demo credentials
3. Browser will prompt for notification permission — click **Allow**
4. On `/dashboard`, wait 5 seconds → OS notification appears
5. Navigate to `/patients` → click **+ Add Patient** → another OS notification fires
6. Click the bell icon in the top bar → see the in-app history

> **Why dev mode doesn't show OS notifications:** vite-plugin-pwa intentionally does not register the SW in `npm run dev` to avoid caching dev bundles. In dev, only the in-app toasts fire (the foreground `Notification` fallback path). All three use cases work in production preview.

---

## 4. UI / UX & Responsiveness

### Responsive breakpoints

| Breakpoint | Layout shifts |
|---|---|
| `< 640px` (mobile) | Sidebar collapses, KPI cards stack 1-column, Patient grid 1-column, Login is single-pane |
| `sm` (≥ 640) | Patient grid 2-column |
| `md` (≥ 768) | KPI cards 2-column |
| `lg` (≥ 1024) | Login splits to 2-pane (marketing + form), Patient grid 3-column, Sidebar visible |
| `xl` (≥ 1280) | KPI cards 4-column |

All breakpoints exercised across `Login`, `Dashboard`, `Analytics`, `Patients`.

### Motion design

`src/lib/motion.ts` — shared variants:
- `fadeUp`, `fadeIn`, `scaleIn`, `slideInRight`
- `staggerContainer(stagger, delay)` — orchestrates child entrance
- `pageTransition` — used by `AnimatePresence` in `AppShell`

**Specific animations:**
- Animated KPI counters via `useMotionValue` + `useSpring` + `animate()` in Dashboard
- Sliding pill in Toggle component (Framer `layoutId` — no JS layout reads)
- Slide-in PatientDrawer with backdrop fade
- Hover lift (`y: -4`) on PatientCard
- Shake-on-error on Login form
- Floating gradient blobs on Login (infinite y/x animation)
- Animated nav indicator in Sidebar (`layoutId="nav-indicator"`)

### Accessibility

- Semantic HTML (`<nav>`, `<main>`, `<header>`)
- Focus rings on all interactive elements (neon teal)
- ARIA labels on icon-only buttons
- **Esc to close** drawer + notification dropdown
- **Click-outside** dismissal on dropdowns
- Keyboard navigation throughout
- `prefers-reduced-motion` honored globally in `src/index.css`

### Loading & error states

- Login: Button spinner during request, field-level validation errors, banner for Firebase errors
- ProtectedRoute: Centered spinner while `authStore.initialized === false`
- Routes: `Suspense` fallback per lazy-loaded page
- All async actions are awaitable from the store with proper `loading` flags

---

## Pages & features

| Module | Highlights |
|---|---|
| **Login** | Two-pane cinematic layout · floating gradient blobs · staggered headline reveal · `useAnimationControls` shake-on-error · Firebase + mock-auth · validation, error, loading states · auto-redirect on session |
| **Dashboard** | Animated KPI counters (`useSpring`) · 12-month admissions/discharges area chart · staggered activity feed · 5-second timed appointment-reminder notification |
| **Analytics** | Three chart cards — full-width AreaChart (patient flow), BarChart (department load), PieChart (status distribution) with custom legend · glassmorphism cards |
| **Patients** | 36 mock patients · **animated Grid ↔ List toggle** · debounced search (300ms) · status chip filters · sortable columns · slide-in detail drawer (Esc to close) · Add Patient action firing both system + in-app notifications · animated row entries |
| **Layout** | Collapsible Sidebar (72 ↔ 260 px) · TopBar with global search + notification bell + user avatar · `AnimatePresence` route transitions |

---

## Folder structure

```
src/
├── components/
│   ├── ui/          Button, Input, Badge, Card, Toggle, Avatar
│   ├── layout/      AppShell, Sidebar, TopBar
│   └── shared/      PatientCard, PatientList, PatientDrawer
├── pages/           Login, Dashboard, Analytics, Patients
├── store/           authStore, patientStore, uiStore (Zustand)
├── lib/             firebase, motion variants, notifications, cn util
├── router/          ProtectedRoute
├── data/            mockPatients (36 records + analytics datasets)
├── types/           shared TS interfaces
├── App.tsx          Router + lazy routes + Suspense
├── main.tsx         createRoot + SW registration
└── index.css        Design tokens, glass utilities, noise overlay
```

---

## Architecture decisions

- **Zustand over Redux** — minimal boilerplate, slice composition by domain, `persist` middleware for UI preferences without extra dependencies
- **Mock-auth fallback** — keeps the demo deployable without Firebase credentials; toggle via env var
- **Code-splitting per route** — each page is `React.lazy()` (verified in build output: separate chunks per page, ~2 KB to ~74 KB gzipped)
- **Composited animations only** — every motion uses `transform` / `opacity`, no layout-thrashing properties
- **vite-plugin-pwa for SW** — Workbox-based, battle-tested, generates manifest + precache strategy out of the box
- **Glassmorphism + noise overlay** — establishes the cyber/technical aesthetic per the premium-frontend-ui skill
- **Path alias `@/*` → `src/*`** — clean imports, configured in both `vite.config.ts` and `tsconfig.app.json`

### Micro-frontend readiness
Folder layout (feature-style boundaries via `pages` + `store` + `components/shared`) is structured so any module (`patients`, `analytics`) can be extracted into a federated remote via `@originjs/vite-plugin-federation` without touching the others — each module owns its store, types, and components.

---

## Deployment (Vercel)

```bash
npm install -g vercel
vercel --prod
```

`vercel.json` already includes the SPA rewrite rule. Add your env vars in the Vercel dashboard if using real Firebase.

### Build output (verified)

```
dist/manifest.webmanifest                    0.31 kB
dist/index.html                              0.81 kB │ gzip:  0.43 kB
dist/sw.js                                  (Workbox SW, precache 17 entries / 935 KiB)
dist/assets/index-*.css                     22.87 kB │ gzip:  5.76 kB
dist/assets/Login-*.js                       7.22 kB │ gzip:  2.63 kB
dist/assets/Dashboard-*.js                  14.40 kB │ gzip:  5.70 kB
dist/assets/Patients-*.js                   13.66 kB │ gzip:  4.10 kB
dist/assets/Analytics-*.js                  74.52 kB │ gzip: 19.76 kB
dist/assets/index-*.js                     338.78 kB │ gzip:105.47 kB
```

---

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Vite dev server (no SW) |
| `npm run build` | Type-check + production build (emits SW + manifest) |
| `npm run preview` | Serve production build locally (registers SW) |
| `npm run lint` | ESLint |

---

## License

MIT — Frontend Developer Assignment submission.
