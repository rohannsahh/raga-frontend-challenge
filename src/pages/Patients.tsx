import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/motion'
import { usePatientStore } from '@/store/patientStore'
import { useUIStore } from '@/store/uiStore'
import { Toggle } from '@/components/ui/Toggle'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { PatientCard } from '@/components/shared/PatientCard'
import { PatientList } from '@/components/shared/PatientList'
import { PatientDrawer } from '@/components/shared/PatientDrawer'
import { sendLocalNotification, requestNotificationPermission } from '@/lib/notifications'
import type { Patient } from '@/types'

const STATUSES: Array<'all' | Patient['status']> = ['all', 'Active', 'Critical', 'Discharged']

export function PatientsPage() {
  const {
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    selectedId,
    selectPatient,
    addPatient,
    filtered,
    patients,
  } = usePatientStore()
  const { patientsView, setPatientsView, pushNotification } = useUIStore()

  const [debouncedSearch, setDebouncedSearch] = useState(search)
  const list = useMemo(() => filtered(), [filtered, debouncedSearch, statusFilter, patients]) // eslint-disable-line react-hooks/exhaustive-deps

  const selected = list.find((p) => p.id === selectedId) || patients.find((p) => p.id === selectedId) || null

  // debounce search input
  const handleSearch = (v: string) => {
    setSearch(v)
    window.clearTimeout((handleSearch as unknown as { _t?: number })._t)
    ;(handleSearch as unknown as { _t?: number })._t = window.setTimeout(
      () => setDebouncedSearch(v),
      300,
    )
  }

  const handleAddDemo = async () => {
    const id = `PT-${String(10000 + patients.length).padStart(5, '0')}`
    const demo: Patient = {
      id,
      name: 'New Demo Patient',
      age: 32,
      gender: 'Other',
      condition: 'Routine Checkup',
      status: 'Active',
      lastVisit: new Date().toISOString(),
      doctor: 'Dr. Maya Iyer',
      department: 'General Medicine',
      bloodGroup: 'O+',
      email: 'demo.patient@example.com',
      phone: '+91 9123456780',
      vitals: { heartRate: 72, bloodPressure: '118/76', temperature: 98.4, oxygen: 99 },
      visits: [{ date: new Date().toISOString(), reason: 'Onboarding', doctor: 'Dr. Maya Iyer' }],
    }
    addPatient(demo)
    await requestNotificationPermission()
    void sendLocalNotification({
      title: 'New patient added',
      body: `${demo.name} has been registered to ${demo.department}.`,
      tag: 'new-patient',
    })
    pushNotification({
      title: 'New patient added',
      body: `${demo.name} registered to ${demo.department}.`,
      type: 'success',
    })
  }

  return (
    <motion.div variants={staggerContainer(0.06, 0)} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={fadeUp} className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="text-[10px] uppercase tracking-[0.28em] text-ink-dim font-mono mb-2">
            ◢ {list.length} of {patients.length} patients
          </div>
          <h2 className="font-display text-display font-semibold tracking-tight leading-[0.95]">
            Patient <span className="text-gradient">registry.</span>
          </h2>
        </div>
        <Button onClick={handleAddDemo} size="md">
          + Add Patient
        </Button>
      </motion.div>

      <motion.div variants={fadeUp} className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
        <div className="flex flex-1 gap-3 max-w-2xl">
          <Input
            placeholder="Search by name, condition, ID…"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            leadingIcon={<SearchIcon className="h-4 w-4" />}
            aria-label="Search patients"
          />
        </div>
        <Toggle
          ariaLabel="View mode"
          value={patientsView}
          onChange={setPatientsView}
          options={[
            { value: 'grid', label: 'Grid', icon: <GridIcon /> },
            { value: 'list', label: 'List', icon: <ListIcon /> },
          ] as const}
        />
      </motion.div>

      <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className="focus:outline-none"
            aria-pressed={statusFilter === s}
          >
            <Badge
              tone={
                statusFilter === s
                  ? s === 'Critical'
                    ? 'critical'
                    : s === 'Discharged'
                      ? 'violet'
                      : 'success'
                  : 'default'
              }
              className="cursor-pointer hover:border-white/20"
            >
              {s === 'all' ? 'All Patients' : s}
            </Badge>
          </button>
        ))}
      </motion.div>

      {patientsView === 'grid' ? (
        <motion.div
          key="grid"
          variants={staggerContainer(0.04, 0)}
          initial="hidden"
          animate="show"
          className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {list.map((p) => (
            <PatientCard key={p.id} patient={p} onClick={() => selectPatient(p.id)} />
          ))}
          {list.length === 0 && (
            <div className="col-span-full text-center text-ink-dim p-12 glass rounded-2xl">
              No patients match your filters.
            </div>
          )}
        </motion.div>
      ) : (
        <motion.div key="list" variants={fadeUp}>
          <PatientList patients={list} onSelect={selectPatient} />
        </motion.div>
      )}

      <PatientDrawer patient={selected} onClose={() => selectPatient(null)} />
    </motion.div>
  )
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  )
}
function GridIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  )
}
function ListIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}
