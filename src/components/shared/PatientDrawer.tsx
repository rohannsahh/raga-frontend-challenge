import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Patient } from '@/types'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'

const statusTone: Record<Patient['status'], 'success' | 'violet' | 'critical'> = {
  Active: 'success',
  Discharged: 'violet',
  Critical: 'critical',
}

interface Props {
  patient: Patient | null
  onClose: () => void
}

export function PatientDrawer({ patient, onClose }: Props) {
  useEffect(() => {
    if (!patient) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [patient, onClose])

  return (
    <AnimatePresence>
      {patient && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-label={`Patient ${patient.name}`}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 38 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-[480px] glass-strong border-l border-white/[0.08] overflow-y-auto"
          >
            <div className="sticky top-0 z-10 glass-strong border-b border-white/[0.06] flex items-center justify-between px-6 h-16">
              <div className="text-[10px] uppercase tracking-[0.24em] text-ink-dim font-mono">
                Patient Profile
              </div>
              <button
                onClick={onClose}
                className="text-ink-muted hover:text-ink transition-colors w-8 h-8 grid place-items-center rounded-full hover:bg-white/[0.04]"
                aria-label="Close drawer"
              >
                ✕
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-4">
                <Avatar name={patient.name} size={64} />
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-semibold tracking-tight">
                    {patient.name}
                  </h3>
                  <div className="text-xs text-ink-dim font-mono mt-1">{patient.id}</div>
                  <div className="mt-2">
                    <Badge tone={statusTone[patient.status]}>{patient.status}</Badge>
                  </div>
                </div>
              </div>

              <Section title="Contact">
                <Row label="Email" value={patient.email} />
                <Row label="Phone" value={patient.phone} />
              </Section>

              <Section title="Medical">
                <Row label="Condition" value={patient.condition} />
                <Row label="Department" value={patient.department} />
                <Row label="Doctor" value={patient.doctor} />
                <Row label="Blood Group" value={patient.bloodGroup} />
                <Row label="Age / Gender" value={`${patient.age} · ${patient.gender}`} />
              </Section>

              <Section title="Vitals · last reading">
                <div className="grid grid-cols-2 gap-3">
                  <Stat label="Heart Rate" value={`${patient.vitals.heartRate} bpm`} />
                  <Stat label="Blood Pressure" value={patient.vitals.bloodPressure} />
                  <Stat label="Temperature" value={`${patient.vitals.temperature} °F`} />
                  <Stat label="Oxygen Sat." value={`${patient.vitals.oxygen}%`} />
                </div>
              </Section>

              <Section title="Visit history">
                <ul className="space-y-3">
                  {patient.visits.map((v, i) => (
                    <li
                      key={i}
                      className="glass rounded-xl p-3 flex items-start gap-3 border border-white/[0.04]"
                    >
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-accent shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-ink truncate">{v.reason}</div>
                        <div className="text-[11px] text-ink-muted">{v.doctor}</div>
                        <div className="text-[10px] text-ink-dim font-mono mt-0.5">
                          {new Date(v.date).toLocaleDateString()}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </Section>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-7">
      <div className="text-[10px] uppercase tracking-[0.24em] text-ink-dim font-mono mb-3">
        {title}
      </div>
      <div className="space-y-2">{children}</div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-sm py-1.5 border-b border-white/[0.04] last:border-0">
      <span className="text-ink-muted">{label}</span>
      <span className="text-ink truncate ml-4 max-w-[60%] text-right">{value}</span>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass rounded-xl p-3 border border-white/[0.04]">
      <div className="text-[10px] uppercase tracking-[0.18em] text-ink-dim">{label}</div>
      <div className="font-display text-lg text-ink mt-1">{value}</div>
    </div>
  )
}
