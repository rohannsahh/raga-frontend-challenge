# B2B Healthcare SaaS UI — Build Plan

> Visual identity: **Cyber / Technical** — dark mode dominance, neon accents (`#00F5D4` teal / `#7B2FBE` violet), monospaced accents, staggered reveal animations.
> Stack: React + TypeScript + Zustand + Firebase Auth + Vite

---

## Phase 0 — Project Scaffolding

- [ ] `npm create vite@latest healthcare-saas -- --template react-ts`
- [ ] Install core dependencies:
  - `zustand` — state management
  - `firebase` — authentication
  - `react-router-dom` — routing
  - `framer-motion` — layout transitions & spring physics
  - `@studio-freight/lenis` — smooth scroll
  - `recharts` — analytics charts
  - `react-query` (@tanstack/react-query) — async data/cache layer
  - `clsx` + `tailwind-merge` — className utilities
  - `tailwindcss` + `@tailwindcss/typography` — styling
- [ ] Configure `tailwind.config.ts` with custom design tokens (colors, fonts, shadows)
- [ ] Set up `tsconfig.json` path aliases (`@/components`, `@/pages`, `@/store`, etc.)
- [ ] Configure ESLint + Prettier
- [ ] Set up Service Worker via `vite-plugin-pwa` (Workbox)

---

## Phase 1 — Folder Structure

```
src/
├── assets/              # fonts, svgs, noise texture
├── components/
│   ├── ui/              # Button, Badge, Card, Toggle, Avatar, Spinner
│   ├── layout/          # AppShell, Sidebar, TopBar, PageWrapper
│   └── shared/          # DataTable, GridCard, PatientCard, NotificationBell
├── features/
│   ├── auth/            # LoginForm, AuthGuard, useAuthStore
│   ├── dashboard/       # StatCard, ActivityFeed, KPIGrid
│   ├── analytics/       # ChartPanel, MetricSelector, DateRangePicker
│   └── patients/        # PatientGrid, PatientList, PatientDrawer, usePatientStore
├── hooks/               # useMediaQuery, useScroll, useNotification
├── lib/                 # firebase.ts, queryClient.ts, motion.ts (variants)
├── pages/               # Login, Dashboard, Analytics, Patients
├── router/              # index.tsx, ProtectedRoute.tsx
├── store/               # authStore, patientStore, uiStore
├── styles/              # globals.css, typography.css
├── sw/                  # service-worker.ts, notifications.ts
└── types/               # Patient, User, Analytics, Notification
```

---

## Phase 2 — Design System & Global Styles

- [ ] Define CSS custom properties (color, spacing, radius, shadow)
  ```css
  --color-bg: #0a0a0f;
  --color-surface: #12121a;
  --color-accent: #00f5d4;
  --color-accent-2: #7b2fbe;
  --color-text: #e8e8f0;
  --color-muted: #5a5a72;
  ```
- [ ] SVG noise overlay component (CSS `mix-blend-mode: overlay`, opacity `0.03`) applied to `<body>`
- [ ] `clamp()`-based fluid typography scale (`--text-hero: clamp(3rem, 8vw, 9rem)`)
- [ ] Glassmorphism surface utility: `backdrop-filter: blur(16px)` + `border: 1px solid rgba(255,255,255,0.06)`
- [ ] Framer Motion global variants file (`fadeUp`, `staggerContainer`, `slideIn`, `scaleIn`)
- [ ] Tailwind config extended with custom tokens

---

## Phase 3 — Authentication (Firebase)

### 3.1 Firebase Setup
- [ ] Create Firebase project, enable Email/Password + Google OAuth
- [ ] `src/lib/firebase.ts` — initialize app, export `auth`
- [ ] Store Firebase config in `.env` (`VITE_FIREBASE_*`)

### 3.2 Auth Store (Zustand)
```ts
// store/authStore.ts
interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (email, password) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}
```
- [ ] `onAuthStateChanged` listener synced to store on app init
- [ ] Persist session via Firebase's built-in persistence (`browserLocalPersistence`)

### 3.3 Login Page (Immersive Entry)
- [ ] Full-viewport dark layout (`100dvh`)
- [ ] Animated entry sequence: staggered fade-up of logo → headline → form fields → CTA
- [ ] Left panel: cinematic blurred gradient / 3D-depth background using `perspective` + floating shapes
- [ ] Right panel: glassmorphism card with login form
- [ ] Form fields: floating-label style, animated focus ring (neon glow)
- [ ] Validation: required fields, email format, min password length (client-side)
- [ ] Error states: shake animation on invalid submit, inline error messages
- [ ] Loading state: spinner replaces button text during async call
- [ ] "Forgot password" link (Firebase `sendPasswordResetEmail`)
- [ ] `ProtectedRoute` wrapper redirects authenticated users away from `/login`

---

## Phase 4 — App Shell & Navigation

### 4.1 Layout Components
- [ ] `AppShell` — flex row: `<Sidebar>` + `<main>`
- [ ] `Sidebar` — collapsible (icon-only ↔ expanded), scroll-aware highlight of active route
  - Nav items: Dashboard, Analytics, Patients, Settings
  - User avatar + logout at bottom
  - Hover: magnetic pull effect on nav icons (JS mouse-distance lerp)
- [ ] `TopBar` — breadcrumb, global search input, notification bell, user menu
- [ ] `PageWrapper` — wraps each page with Framer Motion `AnimatePresence` page transitions (`slideIn` left/right based on route depth)

### 4.2 Scroll Setup
- [ ] Wrap app in Lenis `<SmoothScrollProvider>` — buttery smooth scroll
- [ ] All heavy hover animations gated behind `@media (hover: hover) and (pointer: fine)`
- [ ] `@media (prefers-reduced-motion: reduce)` kills all Framer Motion transitions

---

## Phase 5 — Dashboard Page

- [ ] KPI stat cards (Total Patients, Active Cases, Appointments Today, Revenue MoM)
  - Each card: number counter animation on mount (Framer Motion `useMotionValue` + `useSpring`)
  - Neon accent border-left on active metric
- [ ] Activity feed (recent events list — staggered entrance)
- [ ] Mini sparkline chart per KPI (Recharts `<AreaChart>`)
- [ ] "Quick Actions" row: Add Patient, Export Report, Schedule Appointment
- [ ] Responsive grid: `grid-cols-1 → 2 → 4` breakpoints

---

## Phase 6 — Analytics Page

- [ ] Date range picker (custom, or `react-day-picker`)
- [ ] Metric selector tabs: Patient Trends / Revenue / Appointment Load
- [ ] Charts (Recharts):
  - `<AreaChart>` — patient admissions over time
  - `<BarChart>` — appointments by department
  - `<PieChart>` / `<RadialBarChart>` — case status distribution
- [ ] Chart cards with glassmorphism surfaces + animated entrance (ScrollTrigger pattern via Framer Motion `whileInView`)
- [ ] Export button (print / CSV placeholder)
- [ ] All data served from mock JSON / Zustand store (no real backend)

---

## Phase 7 — Patient Details Module

### 7.1 Data Layer
- [ ] `types/Patient.ts`:
  ```ts
  interface Patient {
    id: string; name: string; age: number; gender: string;
    condition: string; status: 'Active' | 'Discharged' | 'Critical';
    lastVisit: string; doctor: string; avatar?: string;
  }
  ```
- [ ] `store/patientStore.ts` (Zustand):
  - `patients[]`, `viewMode: 'grid' | 'list'`, `search`, `filters`, `selectedPatient`
  - Actions: `setViewMode`, `setSearch`, `setFilter`, `selectPatient`
- [ ] Mock data: 30+ patients generated with realistic data

### 7.2 View Toggle
- [ ] Animated toggle switch component (pill slides between Grid / List icons)
- [ ] State persisted in `uiStore` (survives navigation)

### 7.3 Grid View
- [ ] Responsive card grid: `grid-cols-1 sm:2 md:3 lg:4`
- [ ] `PatientCard`: avatar, name, condition badge, status indicator, last visit
- [ ] Card hover: `scale(1.03)` + soft glow shadow + border neon highlight
- [ ] Staggered card entrance animation on load/filter change

### 7.4 List View
- [ ] `PatientTable`: sortable columns (Name, Age, Condition, Status, Last Visit)
- [ ] Row hover: left-border accent sweep animation
- [ ] Pagination (10 per page) or virtualized scroll for 100+ rows

### 7.5 Patient Drawer / Detail Panel
- [ ] Side drawer slides in from right (`framer-motion` `x: '100%' → 0`)
- [ ] Sections: Profile, Vitals, Visit History, Prescriptions
- [ ] Close on Escape key or backdrop click

### 7.6 Search & Filters
- [ ] Debounced search input (300ms) filters by name/condition
- [ ] Filter chips: Status (Active / Discharged / Critical), Department

---

## Phase 8 — Notifications (Service Worker)

### 8.1 Service Worker Registration
- [ ] `vite-plugin-pwa` generates `sw.js` via Workbox
- [ ] Register SW in `main.tsx` with `registerSW()`
- [ ] Handle SW update prompt (new version banner)

### 8.2 Push / Local Notifications
- [ ] `src/lib/notifications.ts`:
  - `requestPermission()` — asks browser notification permission
  - `sendLocalNotification(title, body, icon)` — fires `new Notification()`
  - `scheduleNotification(title, body, delayMs)` — setTimeout wrapper
- [ ] Use cases implemented:
  1. **New Patient Added** — fires notification when patient record created
  2. **Appointment Reminder** — 5-second demo timer fires on Dashboard load
  3. **Session Expiry Warning** — fires 5 min before Firebase token expiry
- [ ] In-app notification center: bell icon in TopBar, dropdown panel showing last 10 notifications (stored in `uiStore`)

---

## Phase 9 — State Management Summary

| Store | Library | Responsibility |
|---|---|---|
| `authStore` | Zustand | User session, login/logout, loading/error |
| `patientStore` | Zustand | Patient list, CRUD, search/filter, selected patient |
| `uiStore` | Zustand | Theme, viewMode, sidebar collapsed, notifications[] |
| Server cache | TanStack Query | Async data fetching (mock API), cache + refetch |

---

## Phase 10 — Performance & Accessibility

- [ ] Animate only `transform` + `opacity` — never `width`, `height`, `top`
- [ ] `will-change: transform` applied only to active animated elements, removed post-animation
- [ ] React `lazy()` + `Suspense` for all page-level components (code splitting)
- [ ] Images: `loading="lazy"`, use `WebP` avatars
- [ ] Lighthouse targets: Performance ≥90, Accessibility ≥90, Best Practices ≥90
- [ ] ARIA labels on all interactive elements, keyboard navigation support
- [ ] Color contrast ratio ≥ 4.5:1 for all text

---

## Phase 11 — Bonus: Micro-Frontend Architecture

- [ ] Define module boundaries: `auth-shell`, `patient-mfe`, `analytics-mfe`
- [ ] Use Vite Module Federation plugin (`@originjs/vite-plugin-federation`) OR
- [ ] Document the split strategy in `ARCHITECTURE.md` (even without full implementation)
- [ ] Shared component library exported as a separate package under `packages/ui`

---

## Phase 12 — Deployment

- [ ] `.env.example` file with all required variables
- [ ] Firebase `authorized domains` updated with Vercel URL
- [ ] `vercel.json` with SPA rewrite rules (`"rewrites": [{"source": "/(.*)", "destination": "/index.html"}]`)
- [ ] `README.md`: setup instructions, env vars, live link, architecture notes
- [ ] Deploy to Vercel (`vercel --prod`)
- [ ] Test all routes on live URL

---

## Execution Order (Sprint Breakdown)

| Sprint | Tasks | Est. Time |
|---|---|---|
| 0 | Scaffold, dependencies, folder structure, design tokens | Day 1 AM |
| 1 | Firebase setup, Auth store, Login page (full immersive) | Day 1 PM |
| 2 | App shell, Sidebar, TopBar, routing, page transitions | Day 2 AM |
| 3 | Dashboard page (KPIs, charts, activity feed) | Day 2 PM |
| 4 | Analytics page (all charts, filters) | Day 3 AM |
| 5 | Patient module (grid + list + toggle + drawer + search) | Day 3 PM – Day 4 AM |
| 6 | Service Worker + notification system | Day 4 AM |
| 7 | Polish: motion, responsiveness, accessibility, perf audit | Day 4 PM |
| 8 | Deployment, README, final checks | Day 5 AM |

---

## Key Files Checklist (Final)

- [ ] `src/lib/firebase.ts`
- [ ] `src/lib/motion.ts` (shared Framer Motion variants)
- [ ] `src/lib/notifications.ts`
- [ ] `src/store/authStore.ts`
- [ ] `src/store/patientStore.ts`
- [ ] `src/store/uiStore.ts`
- [ ] `src/router/index.tsx` + `ProtectedRoute.tsx`
- [ ] `src/pages/Login.tsx`
- [ ] `src/pages/Dashboard.tsx`
- [ ] `src/pages/Analytics.tsx`
- [ ] `src/pages/Patients.tsx`
- [ ] `src/components/layout/AppShell.tsx`
- [ ] `src/components/layout/Sidebar.tsx`
- [ ] `src/components/layout/TopBar.tsx`
- [ ] `src/components/shared/PatientCard.tsx`
- [ ] `src/components/shared/PatientTable.tsx`
- [ ] `src/components/ui/Toggle.tsx`
- [ ] `src/sw/service-worker.ts`
- [ ] `public/manifest.webmanifest`
- [ ] `vercel.json`
- [ ] `.env.example`
- [ ] `README.md`
