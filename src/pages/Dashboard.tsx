import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform, animate } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { fadeUp, staggerContainer } from '@/lib/motion'
import { ADMISSIONS_TREND } from '@/data/mockPatients'
import { usePatientStore } from '@/store/patientStore'
import { useUIStore } from '@/store/uiStore'
import { scheduleNotification } from '@/lib/notifications'
import { Area, AreaChart, ResponsiveContainer, Tooltip } from 'recharts'

export function DashboardPage() {
  const patients = usePatientStore((s) => s.patients)
  const pushNotification = useUIStore((s) => s.pushNotification)

  const totalPatients = patients.length
  const active = patients.filter((p) => p.status === 'Active').length
  const critical = patients.filter((p) => p.status === 'Critical').length

  // Demo: appointment reminder fires 5s after dashboard mounts (use case #2)
  useEffect(() => {
    const t = scheduleNotification(
      {
        title: 'Upcoming appointment',
        body: 'Dr. Maya Iyer · Cardiology consult in 15 minutes',
        tag: 'apt-reminder',
      },
      5000,
    )
    const inAppT = window.setTimeout(() => {
      pushNotification({
        title: 'Upcoming appointment',
        body: 'Dr. Maya Iyer · Cardiology consult in 15 minutes',
        type: 'info',
      })
    }, 5000)
    return () => {
      clearTimeout(t)
      clearTimeout(inAppT)
    }
  }, [pushNotification])

  return (
    <motion.div variants={staggerContainer(0.08, 0)} initial="hidden" animate="show" className="space-y-8">
      <motion.div variants={fadeUp} className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="text-[10px] uppercase tracking-[0.28em] text-ink-dim font-mono mb-2">
            ◢ Live · {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
          </div>
          <h2 className="font-display text-display font-semibold tracking-tight leading-[0.95]">
            Today's <span className="text-gradient">command center.</span>
          </h2>
        </div>
        <div className="flex gap-2">
          <Badge tone="success">● Systems nominal</Badge>
          <Badge tone="violet">{critical} critical</Badge>
        </div>
      </motion.div>

      {/* KPIs */}
      <motion.div
        variants={staggerContainer(0.07, 0.1)}
        className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      >
        <KPICard label="Total Patients" value={totalPatients} delta="+8.2%" tone="accent" />
        <KPICard label="Active Cases" value={active} delta="+3.1%" tone="violet" />
        <KPICard label="Appointments Today" value={42} delta="+12%" tone="amber" />
        <KPICard label="Revenue MoM" value={186420} prefix="$" delta="+5.4%" tone="accent" />
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Trend chart */}
        <motion.div variants={fadeUp} className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-[10px] uppercase tracking-[0.24em] text-ink-dim font-mono">
                  Last 12 months
                </div>
                <h3 className="font-display text-xl font-semibold mt-1">Patient flow</h3>
              </div>
              <div className="flex gap-2">
                <Badge tone="success">Admissions</Badge>
                <Badge tone="violet">Discharges</Badge>
              </div>
            </div>
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={ADMISSIONS_TREND} margin={{ left: -20, right: 0 }}>
                  <defs>
                    <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00f5d4" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="#00f5d4" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gb" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7b2fbe" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="#7b2fbe" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Tooltip
                    contentStyle={{
                      background: '#12121a',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: 12,
                      fontSize: 12,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="admissions"
                    stroke="#00f5d4"
                    strokeWidth={2}
                    fill="url(#ga)"
                  />
                  <Area
                    type="monotone"
                    dataKey="discharges"
                    stroke="#7b2fbe"
                    strokeWidth={2}
                    fill="url(#gb)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        {/* Activity feed */}
        <motion.div variants={fadeUp}>
          <Card className="p-6 h-full">
            <div className="text-[10px] uppercase tracking-[0.24em] text-ink-dim font-mono mb-1">
              Activity
            </div>
            <h3 className="font-display text-xl font-semibold mb-5">Recent events</h3>
            <motion.ul variants={staggerContainer(0.06, 0.1)} className="space-y-4">
              {ACTIVITY.map((a) => (
                <motion.li key={a.id} variants={fadeUp} className="flex gap-3">
                  <span className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${a.color}`} />
                  <div className="min-w-0">
                    <div className="text-sm text-ink">{a.title}</div>
                    <div className="text-xs text-ink-muted truncate">{a.detail}</div>
                    <div className="text-[10px] text-ink-dim mt-0.5 font-mono">{a.time}</div>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}

function KPICard({
  label,
  value,
  prefix = '',
  delta,
  tone,
}: {
  label: string
  value: number
  prefix?: string
  delta: string
  tone: 'accent' | 'violet' | 'amber'
}) {
  const mv = useMotionValue(0)
  const spring = useSpring(mv, { stiffness: 80, damping: 18 })
  const display = useTransform(spring, (v) => `${prefix}${Math.round(v).toLocaleString()}`)

  useEffect(() => {
    const c = animate(mv, value, { duration: 1.4, ease: [0.16, 1, 0.3, 1] })
    return () => c.stop()
  }, [mv, value])

  const accentMap = {
    accent: 'border-l-accent shadow-[inset_3px_0_0_#00f5d4]',
    violet: 'border-l-accent-violet shadow-[inset_3px_0_0_#7b2fbe]',
    amber: 'border-l-accent-amber shadow-[inset_3px_0_0_#ffb547]',
  }

  return (
    <motion.div variants={fadeUp}>
      <Card className={`p-5 relative ${accentMap[tone]}`}>
        <div className="text-[10px] uppercase tracking-[0.24em] text-ink-dim font-mono">{label}</div>
        <motion.div className="mt-3 font-display text-3xl md:text-4xl font-semibold tracking-tight">
          {display}
        </motion.div>
        <div className="mt-2 text-xs text-accent font-mono">{delta} vs last week</div>
      </Card>
    </motion.div>
  )
}

const ACTIVITY = [
  { id: 1, title: 'New patient admitted', detail: 'Arjun Patel · Cardiology', time: '2 min ago', color: 'bg-accent' },
  { id: 2, title: 'Lab results uploaded', detail: 'Sara Khan · CBC panel', time: '14 min ago', color: 'bg-accent-violet' },
  { id: 3, title: 'Critical alert resolved', detail: 'Bed 12 · ICU', time: '38 min ago', color: 'bg-accent-amber' },
  { id: 4, title: 'Appointment scheduled', detail: 'Liam Singh · 4:30 PM', time: '1 hr ago', color: 'bg-accent' },
  { id: 5, title: 'Discharge processed', detail: 'Maya Iyer signed off', time: '2 hr ago', color: 'bg-accent-violet' },
]
