import { useEffect, useState } from 'react'
import { motion, useAnimationControls } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useUIStore } from '@/store/uiStore'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { fadeUp, staggerContainer } from '@/lib/motion'

export function LoginPage() {
  const navigate = useNavigate()
  const { login, loading, error, clearError, user } = useAuthStore()
  const pushNotification = useUIStore((s) => s.pushNotification)

  const [email, setEmail] = useState('demo@medicore.health')
  const [password, setPassword] = useState('password123')
  const [touched, setTouched] = useState(false)
  const cardControls = useAnimationControls()

  useEffect(() => {
    if (user) navigate('/dashboard', { replace: true })
  }, [user, navigate])

  useEffect(() => {
    void cardControls.start('show')
  }, [cardControls])

  const emailErr =
    touched && (!email ? 'Email is required' : !/^\S+@\S+\.\S+$/.test(email) ? 'Enter a valid email' : '')
  const pwErr =
    touched && (!password ? 'Password is required' : password.length < 6 ? 'Min 6 characters' : '')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (emailErr || pwErr || !email || !password) {
      void cardControls.start({
        x: [0, -10, 10, -8, 8, -4, 0],
        transition: { duration: 0.45 },
      })
      return
    }
    try {
      await login(email, password)
      pushNotification({
        title: 'Welcome back',
        body: `Signed in as ${email}`,
        type: 'success',
      })
      navigate('/dashboard', { replace: true })
    } catch {
      void cardControls.start({
        x: [0, -10, 10, -8, 8, -4, 0],
        transition: { duration: 0.45 },
      })
    }
  }

  return (
    <div className="relative min-h-dvh w-full overflow-hidden grid lg:grid-cols-2">
      {/* LEFT — cinematic backdrop */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 overflow-hidden">
        {/* floating depth shapes */}
        <motion.div
          aria-hidden
          className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle,#7b2fbe 0%, transparent 60%)' }}
          animate={{ y: [0, 24, 0], x: [0, 16, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          aria-hidden
          className="absolute bottom-[-15%] right-[-10%] w-[480px] h-[480px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle,#00f5d4 0%, transparent 60%)' }}
          animate={{ y: [0, -20, 0], x: [0, -12, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.div
          variants={staggerContainer(0.08, 0.1)}
          initial="hidden"
          animate="show"
          className="relative z-10"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <div className="grid place-items-center w-11 h-11 rounded-xl bg-gradient-to-br from-accent to-accent-violet shadow-glow">
              <span className="text-bg font-bold text-lg">+</span>
            </div>
            <div>
              <div className="font-display font-bold text-xl tracking-tight">MediCore</div>
              <div className="text-[10px] uppercase tracking-[0.24em] text-ink-dim">
                Healthcare OS
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.1, 0.3)}
          initial="hidden"
          animate="show"
          className="relative z-10 max-w-xl"
        >
          <motion.div
            variants={fadeUp}
            className="text-[10px] uppercase tracking-[0.32em] text-accent mb-6 font-mono"
          >
            ◢ B2B Healthcare Platform
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="font-display font-bold leading-[0.95] tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
          >
            Operate care <br />
            with <span className="text-gradient">precision.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-6 text-base text-ink-muted leading-relaxed max-w-md">
            Real-time patient telemetry, fluid analytics, and intelligent workflows — engineered
            for clinical teams that move fast.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex items-center gap-6 text-xs text-ink-dim font-mono">
            <Stat label="Patients" value="12.4K" />
            <span className="w-px h-8 bg-white/10" />
            <Stat label="Hospitals" value="86" />
            <span className="w-px h-8 bg-white/10" />
            <Stat label="Uptime" value="99.99%" />
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.6 }}
          className="relative z-10 text-[10px] uppercase tracking-[0.24em] text-ink-dim font-mono"
        >
          v1.0 · ISO 27001 · HIPAA
        </motion.div>
      </div>

      {/* RIGHT — auth card */}
      <div className="relative flex items-center justify-center p-6 sm:p-10 min-h-dvh">
        <motion.div
          animate={cardControls}
          variants={staggerContainer(0.06, 0.2)}
          initial="hidden"
          className="w-full max-w-md"
        >
          <motion.div variants={fadeUp} className="lg:hidden flex items-center gap-3 mb-10">
            <div className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-accent-violet shadow-glow">
              <span className="text-bg font-bold">+</span>
            </div>
            <div className="font-display font-bold tracking-tight text-lg">MediCore</div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="text-[10px] uppercase tracking-[0.32em] text-ink-dim font-mono mb-3"
          >
            ▸ Sign in to continue
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-display font-semibold tracking-tight text-3xl mb-2"
          >
            Welcome back.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-ink-muted text-sm mb-8">
            Use your clinical workspace credentials.
          </motion.p>

          <form onSubmit={handleSubmit} noValidate>
            <motion.div variants={fadeUp} className="space-y-4">
              <Input
                label="Work Email"
                type="email"
                name="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) clearError()
                }}
                error={emailErr || undefined}
                autoComplete="email"
                placeholder="you@hospital.com"
              />
              <Input
                label="Password"
                type="password"
                name="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (error) clearError()
                }}
                error={pwErr || undefined}
                autoComplete="current-password"
                placeholder="••••••••"
              />
            </motion.div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 px-3 py-2 text-xs rounded-lg border border-accent-red/30 bg-accent-red/10 text-accent-red"
                role="alert"
              >
                {error}
              </motion.div>
            )}

            <motion.div variants={fadeUp} className="mt-3 flex items-center justify-between text-xs text-ink-muted">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-accent" />
                Remember device
              </label>
              <button type="button" className="hover:text-accent transition-colors">
                Forgot password?
              </button>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-7">
              <Button type="submit" loading={loading} className="w-full">
                {loading ? '' : 'Sign In'}
              </Button>
            </motion.div>

            <motion.p variants={fadeUp} className="mt-6 text-xs text-ink-dim font-mono text-center">
              Demo: any valid email · password ≥ 6 chars
            </motion.p>
          </form>
        </motion.div>
      </div>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-ink font-display text-xl tracking-tight">{value}</div>
      <div className="text-[10px] uppercase tracking-[0.2em] text-ink-dim mt-0.5">{label}</div>
    </div>
  )
}
