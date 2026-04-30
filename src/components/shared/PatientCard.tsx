import { motion } from 'framer-motion'
import type { Patient } from '@/types'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { fadeUp } from '@/lib/motion'

const statusTone: Record<Patient['status'], 'success' | 'violet' | 'critical'> = {
  Active: 'success',
  Discharged: 'violet',
  Critical: 'critical',
}

interface Props {
  patient: Patient
  onClick: () => void
}

export function PatientCard({ patient, onClick }: Props) {
  return (
    <motion.button
      variants={fadeUp}
      onClick={onClick}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 350, damping: 26 }}
      className="text-left w-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 rounded-2xl"
    >
      <Card className="p-5 hover:border-accent/30 hover:shadow-glow transition-all duration-300 h-full">
        <div className="flex items-start gap-3">
          <Avatar name={patient.name} size={44} />
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-ink truncate">{patient.name}</div>
            <div className="text-xs text-ink-dim font-mono mt-0.5">{patient.id}</div>
          </div>
          <Badge tone={statusTone[patient.status]}>{patient.status}</Badge>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
          <Field label="Condition" value={patient.condition} />
          <Field label="Department" value={patient.department} />
          <Field label="Age / Gender" value={`${patient.age} · ${patient.gender}`} />
          <Field label="Blood" value={patient.bloodGroup} />
        </div>

        <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-ink-muted">
          <span className="truncate">{patient.doctor}</span>
          <span className="font-mono text-ink-dim">
            {new Date(patient.lastVisit).toLocaleDateString()}
          </span>
        </div>
      </Card>
    </motion.button>
  )
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <div className="text-[9px] uppercase tracking-[0.2em] text-ink-dim mb-0.5">{label}</div>
      <div className="text-ink truncate">{value}</div>
    </div>
  )
}
