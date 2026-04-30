export interface Patient {
  id: string
  name: string
  age: number
  gender: 'Male' | 'Female' | 'Other'
  condition: string
  status: 'Active' | 'Discharged' | 'Critical'
  lastVisit: string // ISO date
  doctor: string
  department: string
  bloodGroup: string
  email: string
  phone: string
  vitals: {
    heartRate: number
    bloodPressure: string
    temperature: number
    oxygen: number
  }
  visits: Array<{ date: string; reason: string; doctor: string }>
}

export interface AppUser {
  uid: string
  email: string | null
  displayName: string | null
  photoURL: string | null
}

export interface AppNotification {
  id: string
  title: string
  body: string
  createdAt: number
  read: boolean
  type: 'info' | 'warning' | 'success' | 'critical'
}
