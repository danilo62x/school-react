// Domain model for the School Management template. Human-readable labels render
// via i18n keys (statuses, shifts, bimesters, tuition status); raw values (names,
// numbers, dates) live in the mock data and stores directly.

export type StudentStatus = 'active' | 'overdue' | 'transferred'

export interface Guardian {
  name: string
  relation: string
  phone: string
  email: string
}

export interface Student {
  id: number
  name: string
  /** enrollment / registration number, e.g. "2024-0142" */
  registration: string
  photo: string
  classId: number
  guardian: Guardian
  phone: string
  email: string
  status: StudentStatus
  /** ISO birth date */
  birthDate: string
  /** ISO enrollment date */
  enrolledAt: string
}

export type Shift = 'morning' | 'afternoon' | 'evening'

export interface SchoolClass {
  id: number
  name: string
  /** série / grade, e.g. "5º Ano", "1ª Série EM" */
  grade: string
  shift: Shift
  room: string
  /** id of the homeroom teacher (professor regente) */
  teacherId: number
  /** subject ids taught in this class */
  subjectIds: number[]
}

export interface Teacher {
  id: number
  name: string
  photo: string
  email: string
  phone: string
  /** subject ids this teacher is qualified for */
  subjectIds: number[]
  /** ISO hire date */
  hiredAt: string
}

export interface Subject {
  id: number
  name: string
  /** short code, e.g. "MAT", "POR" */
  code: string
  /** weekly class hours */
  weeklyHours: number
}

export type Bimester = 1 | 2 | 3 | 4

export interface Grade {
  studentId: number
  subjectId: number
  bimester: Bimester
  /** score 0–10, null = not yet assigned */
  score: number | null
}

export type AttendanceStatus = 'present' | 'absent' | 'justified'

export interface AttendanceRecord {
  studentId: number
  /** ISO date (YYYY-MM-DD) */
  date: string
  status: AttendanceStatus
}

export type TuitionStatus = 'paid' | 'pending' | 'overdue'

export interface Tuition {
  id: number
  studentId: number
  /** competência, YYYY-MM */
  competence: string
  amount: number
  status: TuitionStatus
  /** ISO due date */
  dueDate: string
  /** ISO payment date (when paid) */
  paidAt: string | null
}

export type AnnouncementKind = 'info' | 'event' | 'warning'

export interface Announcement {
  id: number
  title: string
  body: string
  kind: AnnouncementKind
  /** ISO date */
  date: string
  author: string
}

/** Pre-computed dashboard series (mock-friendly, not derived from records). */
export interface EnrollmentSeries {
  categories: string[]
  enrollments: number[]
}

export interface SubjectAverage {
  subject: string
  average: number
}
