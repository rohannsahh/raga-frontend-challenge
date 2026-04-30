import { motion } from 'framer-motion'
import type { Patient } from '@/types'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { usePatientStore, type SortKey } from '@/store/patientStore'
import { cn } from '@/lib/cn'

const statusTone: Record<Patient['status'], 'success' | 'violet' | 'critical'> = {
  Active: 'success',
  Discharged: 'violet',
  Critical: 'critical',
}

interface Props {
  patients: Patient[]
  onSelect: (id: string) => void
}

const COLUMNS: Array<{ key: SortKey | null; label: string; sortable: boolean; className?: string }> = [
  { key: 'name', label: 'Patient', sortable: true },
  { key: null, label: 'Condition', sortable: false },
  { key: null, label: 'Department', sortable: false, className: 'hidden lg:table-cell' },
  { key: 'age', label: 'Age', sortable: true, className: 'hidden md:table-cell' },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'lastVisit', label: 'Last Visit', sortable: true, className: 'hidden md:table-cell' },
]

export function PatientList({ patients, onSelect }: Props) {
  const { sortKey, sortDir, setSort } = usePatientStore()

  return (
    <div className="overflow-x-auto rounded-2xl glass border border-white/[0.06]">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-white/[0.06]">
            {COLUMNS.map((col) => (
              <th
                key={col.label}
                className={cn(
                  'text-left px-4 py-3 text-[10px] uppercase tracking-[0.18em] font-medium text-ink-dim',
                  col.className,
                )}
              >
                {col.sortable && col.key ? (
                  <button
                    onClick={() => setSort(col.key as SortKey)}
                    className="hover:text-accent inline-flex items-center gap-1.5 transition-colors"
                  >
                    {col.label}
                    {sortKey === col.key && (
                      <span className="text-accent">{sortDir === 'asc' ? '▲' : '▼'}</span>
                    )}
                  </button>
                ) : (
                  col.label
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {patients.map((p, i) => (
            <motion.tr
              key={p.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.015, 0.4) }}
              onClick={() => onSelect(p.id)}
              className="group cursor-pointer border-b border-white/[0.04] last:border-0 hover:bg-white/[0.025] relative"
            >
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="absolute left-0 top-0 bottom-0 w-[2px] bg-accent scale-y-0 group-hover:scale-y-100 origin-center transition-transform" />
                  <Avatar name={p.name} size={32} />
                  <div className="min-w-0">
                    <div className="font-medium text-ink truncate">{p.name}</div>
                    <div className="text-[10px] text-ink-dim font-mono">{p.id}</div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-ink-muted">{p.condition}</td>
              <td className="px-4 py-3 text-ink-muted hidden lg:table-cell">{p.department}</td>
              <td className="px-4 py-3 text-ink-muted hidden md:table-cell">{p.age}</td>
              <td className="px-4 py-3">
                <Badge tone={statusTone[p.status]}>{p.status}</Badge>
              </td>
              <td className="px-4 py-3 text-ink-dim font-mono text-xs hidden md:table-cell">
                {new Date(p.lastVisit).toLocaleDateString()}
              </td>
            </motion.tr>
          ))}
          {patients.length === 0 && (
            <tr>
              <td colSpan={COLUMNS.length} className="text-center text-ink-dim p-12">
                No patients match your filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
