import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { fadeUp, staggerContainer } from '@/lib/motion'
import {
  ADMISSIONS_TREND,
  DEPARTMENT_LOAD,
  STATUS_DISTRIBUTION,
} from '@/data/mockPatients'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const tooltipStyle = {
  background: '#12121a',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 12,
  fontSize: 12,
}
const axisStyle = { fontSize: 11, fill: '#5a5a72' }

export function AnalyticsPage() {
  return (
    <motion.div variants={staggerContainer(0.08, 0)} initial="hidden" animate="show" className="space-y-8">
      <motion.div variants={fadeUp}>
        <div className="text-[10px] uppercase tracking-[0.28em] text-ink-dim font-mono mb-2">
          ◢ Insights · Last 12 months
        </div>
        <h2 className="font-display text-display font-semibold tracking-tight leading-[0.95]">
          Performance <span className="text-gradient">at a glance.</span>
        </h2>
      </motion.div>

      <motion.div variants={fadeUp}>
        <Card className="p-6">
          <Header eyebrow="Trend" title="Admissions vs Discharges" />
          <div className="h-[320px] mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ADMISSIONS_TREND}>
                <defs>
                  <linearGradient id="ga2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00f5d4" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#00f5d4" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gb2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7b2fbe" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="#7b2fbe" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
                <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="admissions" stroke="#00f5d4" strokeWidth={2} fill="url(#ga2)" />
                <Area type="monotone" dataKey="discharges" stroke="#7b2fbe" strokeWidth={2} fill="url(#gb2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-5">
        <motion.div variants={fadeUp} className="lg:col-span-3">
          <Card className="p-6 h-full">
            <Header eyebrow="Workload" title="Appointments by department" />
            <div className="h-[300px] mt-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DEPARTMENT_LOAD}>
                  <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="department" tick={axisStyle} axisLine={false} tickLine={false} interval={0} angle={-15} dy={10} height={60} />
                  <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(0,245,212,0.04)' }} />
                  <Bar dataKey="appointments" fill="#00f5d4" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp} className="lg:col-span-2">
          <Card className="p-6 h-full">
            <Header eyebrow="Status mix" title="Patient distribution" />
            <div className="h-[300px] mt-6">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip contentStyle={tooltipStyle} />
                  <Pie
                    data={STATUS_DISTRIBUTION}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={70}
                    outerRadius={110}
                    paddingAngle={3}
                    stroke="rgba(0,0,0,0.4)"
                  >
                    {STATUS_DISTRIBUTION.map((s) => (
                      <Cell key={s.name} fill={s.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="space-y-2 mt-2">
              {STATUS_DISTRIBUTION.map((s) => (
                <li key={s.name} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-ink-muted">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                    {s.name}
                  </span>
                  <span className="font-mono text-ink">{s.value}</span>
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}

function Header({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.24em] text-ink-dim font-mono">
        {eyebrow}
      </div>
      <h3 className="font-display text-xl font-semibold mt-1">{title}</h3>
    </div>
  )
}
