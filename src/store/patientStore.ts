import { create } from 'zustand'
import type { Patient } from '@/types'
import { MOCK_PATIENTS } from '@/data/mockPatients'

export type ViewMode = 'grid' | 'list'
export type SortKey = 'name' | 'age' | 'lastVisit' | 'status'

interface PatientState {
  patients: Patient[]
  search: string
  statusFilter: 'all' | Patient['status']
  departmentFilter: string
  sortKey: SortKey
  sortDir: 'asc' | 'desc'
  selectedId: string | null

  setSearch: (q: string) => void
  setStatusFilter: (s: PatientState['statusFilter']) => void
  setDepartmentFilter: (d: string) => void
  setSort: (key: SortKey) => void
  selectPatient: (id: string | null) => void
  addPatient: (p: Patient) => void

  filtered: () => Patient[]
}

export const usePatientStore = create<PatientState>((set, get) => ({
  patients: MOCK_PATIENTS,
  search: '',
  statusFilter: 'all',
  departmentFilter: 'all',
  sortKey: 'lastVisit',
  sortDir: 'desc',
  selectedId: null,

  setSearch: (q) => set({ search: q }),
  setStatusFilter: (s) => set({ statusFilter: s }),
  setDepartmentFilter: (d) => set({ departmentFilter: d }),
  setSort: (key) =>
    set((state) => ({
      sortKey: key,
      sortDir: state.sortKey === key && state.sortDir === 'asc' ? 'desc' : 'asc',
    })),
  selectPatient: (id) => set({ selectedId: id }),
  addPatient: (p) => set((s) => ({ patients: [p, ...s.patients] })),

  filtered: () => {
    const { patients, search, statusFilter, departmentFilter, sortKey, sortDir } = get()
    const q = search.trim().toLowerCase()
    let out = patients.filter((p) => {
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.condition.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q)
      const matchS = statusFilter === 'all' || p.status === statusFilter
      const matchD = departmentFilter === 'all' || p.department === departmentFilter
      return matchQ && matchS && matchD
    })
    out = [...out].sort((a, b) => {
      let cmp = 0
      if (sortKey === 'name') cmp = a.name.localeCompare(b.name)
      else if (sortKey === 'age') cmp = a.age - b.age
      else if (sortKey === 'status') cmp = a.status.localeCompare(b.status)
      else cmp = +new Date(a.lastVisit) - +new Date(b.lastVisit)
      return sortDir === 'asc' ? cmp : -cmp
    })
    return out
  },
}))
