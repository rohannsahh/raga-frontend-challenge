// Mock patient dataset — used in place of a backend for the demo.
import type { Patient } from '@/types'

const conditions = [
  'Hypertension',
  'Type II Diabetes',
  'Asthma',
  'Cardiac Arrhythmia',
  'Migraine',
  'Post-op Recovery',
  'Pneumonia',
  'Anemia',
  'Arthritis',
  'Anxiety Disorder',
]

const departments = [
  'Cardiology',
  'Endocrinology',
  'Pulmonology',
  'Neurology',
  'Orthopedics',
  'Psychiatry',
  'General Medicine',
]

const doctors = [
  'Dr. Aiden Hart',
  'Dr. Maya Iyer',
  'Dr. Leo Chen',
  'Dr. Priya Rao',
  'Dr. Marcus Vale',
  'Dr. Elena Voss',
  'Dr. Noor Kapoor',
]

const firstNames = [
  'Arjun',
  'Sara',
  'Liam',
  'Ananya',
  'Ethan',
  'Zara',
  'Kai',
  'Maya',
  'Owen',
  'Riya',
  'Felix',
  'Iris',
  'Theo',
  'Nia',
  'Ezra',
  'Lila',
  'Jude',
  'Anya',
  'Rohan',
  'Mira',
  'Cyrus',
  'Indra',
  'Soren',
  'Aria',
  'Tariq',
  'Diya',
  'Nikhil',
  'Hana',
  'Yusuf',
  'Asha',
]

const lastNames = [
  'Mehta',
  'Patel',
  'Khan',
  'Singh',
  'Roy',
  'Shah',
  'Verma',
  'Iyer',
  'Nair',
  'Kapoor',
  'Joshi',
  'Bose',
  'Das',
  'Sen',
  'Reddy',
]

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']
const statuses: Patient['status'][] = ['Active', 'Active', 'Active', 'Discharged', 'Critical']
const genders: Patient['gender'][] = ['Male', 'Female', 'Female', 'Male', 'Other']

function rand<T>(arr: readonly T[], i: number): T {
  return arr[i % arr.length] as T
}
function pseudo(seed: number, mod: number) {
  return Math.abs(Math.sin(seed * 9301 + 49297) * 233280) % mod
}

export const MOCK_PATIENTS: Patient[] = Array.from({ length: 36 }, (_, i) => {
  const seed = i + 1
  const first = rand(firstNames, Math.floor(pseudo(seed, firstNames.length)))
  const last = rand(lastNames, Math.floor(pseudo(seed + 1, lastNames.length)))
  const condition = rand(conditions, Math.floor(pseudo(seed + 2, conditions.length)))
  const department = rand(departments, Math.floor(pseudo(seed + 3, departments.length)))
  const doctor = rand(doctors, Math.floor(pseudo(seed + 4, doctors.length)))
  const status = rand(statuses, Math.floor(pseudo(seed + 5, statuses.length)))
  const gender = rand(genders, Math.floor(pseudo(seed + 6, genders.length)))
  const age = 18 + Math.floor(pseudo(seed + 7, 70))
  const bloodGroup = rand(bloodGroups, Math.floor(pseudo(seed + 8, bloodGroups.length)))
  const daysAgo = Math.floor(pseudo(seed + 9, 90))
  const lastVisit = new Date(Date.now() - daysAgo * 86400000).toISOString()

  return {
    id: `PT-${String(1000 + i).padStart(5, '0')}`,
    name: `${first} ${last}`,
    age,
    gender,
    condition,
    status,
    lastVisit,
    doctor,
    department,
    bloodGroup,
    email: `${first.toLowerCase()}.${last.toLowerCase()}@example.com`,
    phone: `+91 9${String(Math.floor(pseudo(seed + 10, 999999999))).padStart(9, '0')}`,
    vitals: {
      heartRate: 60 + Math.floor(pseudo(seed + 11, 40)),
      bloodPressure: `${110 + Math.floor(pseudo(seed + 12, 30))}/${70 + Math.floor(pseudo(seed + 13, 20))}`,
      temperature: Number((97 + pseudo(seed + 14, 3)).toFixed(1)),
      oxygen: 94 + Math.floor(pseudo(seed + 15, 6)),
    },
    visits: Array.from({ length: 3 }, (_, v) => ({
      date: new Date(Date.now() - (daysAgo + v * 30) * 86400000).toISOString(),
      reason: rand(conditions, Math.floor(pseudo(seed + 20 + v, conditions.length))),
      doctor: rand(doctors, Math.floor(pseudo(seed + 30 + v, doctors.length))),
    })),
  }
})

// Derived analytics datasets
export const ADMISSIONS_TREND = Array.from({ length: 12 }, (_, i) => ({
  month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
  admissions: 120 + Math.floor(pseudo(i + 100, 80)),
  discharges: 100 + Math.floor(pseudo(i + 200, 80)),
}))

export const DEPARTMENT_LOAD = departments.map((d, i) => ({
  department: d,
  appointments: 40 + Math.floor(pseudo(i + 300, 90)),
}))

export const STATUS_DISTRIBUTION = (() => {
  const map: Record<Patient['status'], number> = { Active: 0, Discharged: 0, Critical: 0 }
  MOCK_PATIENTS.forEach((p) => (map[p.status] += 1))
  return [
    { name: 'Active', value: map.Active, color: '#00f5d4' },
    { name: 'Discharged', value: map.Discharged, color: '#7b2fbe' },
    { name: 'Critical', value: map.Critical, color: '#ff4d6d' },
  ]
})()
