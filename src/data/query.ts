import type {
  AttendanceRecord,
  Bimester,
  Grade,
  SchoolClass,
  Student,
  Subject,
  SubjectAverage,
  Teacher,
  Tuition,
} from './types'
import { average } from '@/lib/format'

// ---- Lookups ------------------------------------------------------------

export function className(classes: SchoolClass[], id: number): string {
  return classes.find((c) => c.id === id)?.name ?? '—'
}

export function teacherName(teachers: Teacher[], id: number): string {
  return teachers.find((t) => t.id === id)?.name ?? '—'
}

export function subjectName(subjects: Subject[], id: number): string {
  return subjects.find((s) => s.id === id)?.name ?? '—'
}

export function studentName(students: Student[], id: number): string {
  return students.find((s) => s.id === id)?.name ?? '—'
}

// ---- Students -----------------------------------------------------------

export interface StudentFilters {
  query?: string
  classId?: number | ''
  status?: string
}

export function filterStudents(list: Student[], f: StudentFilters): Student[] {
  let out = list
  if (f.query) {
    const q = f.query.trim().toLowerCase()
    out = out.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.registration.toLowerCase().includes(q) ||
        s.guardian.name.toLowerCase().includes(q)
    )
  }
  if (f.classId !== undefined && f.classId !== '') out = out.filter((s) => s.classId === f.classId)
  if (f.status) out = out.filter((s) => s.status === f.status)
  return out
}

export function paginate<T>(list: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize
  return list.slice(start, start + pageSize)
}

export function studentsInClass(students: Student[], classId: number): Student[] {
  return students.filter((s) => s.classId === classId)
}

// ---- Grades -------------------------------------------------------------

/** Single grade record for a student/subject/bimester (or undefined). */
export function findGrade(
  grades: Grade[],
  studentId: number,
  subjectId: number,
  bimester: Bimester
): Grade | undefined {
  return grades.find((g) => g.studentId === studentId && g.subjectId === subjectId && g.bimester === bimester)
}

/**
 * Grades for every student of a class, for a given subject + bimester — the
 * matrix the GradeTable edits.
 */
export function classGrades(
  grades: Grade[],
  students: Student[],
  classId: number,
  subjectId: number,
  bimester: Bimester
): { student: Student; grade: Grade | undefined }[] {
  return studentsInClass(students, classId).map((student) => ({
    student,
    grade: findGrade(grades, student.id, subjectId, bimester),
  }))
}

/** Average across all bimesters for a student in one subject. */
export function subjectAverage(grades: Grade[], studentId: number, subjectId: number): number {
  const scores = grades
    .filter((g) => g.studentId === studentId && g.subjectId === subjectId && g.score != null)
    .map((g) => g.score as number)
  return average(scores)
}

/** Boletim: per-subject scores by bimester + average + situation. */
export interface ReportRow {
  subject: Subject
  byBimester: Record<Bimester, number | null>
  average: number
  passing: boolean
}

export const PASSING_AVERAGE = 6

export function reportCard(
  grades: Grade[],
  student: Student,
  cls: SchoolClass,
  subjects: Subject[]
): ReportRow[] {
  return cls.subjectIds.map((subjectId) => {
    const subject = subjects.find((s) => s.id === subjectId)!
    const byBimester = {} as Record<Bimester, number | null>
    ;([1, 2, 3, 4] as Bimester[]).forEach((b) => {
      byBimester[b] = findGrade(grades, student.id, subjectId, b)?.score ?? null
    })
    const avg = subjectAverage(grades, student.id, subjectId)
    return { subject, byBimester, average: avg, passing: avg >= PASSING_AVERAGE }
  })
}

/** Overall average of one student across all subjects/bimesters. */
export function studentOverall(grades: Grade[], studentId: number): number {
  const scores = grades.filter((g) => g.studentId === studentId && g.score != null).map((g) => g.score as number)
  return average(scores)
}

/** Per-subject average across the whole school (dashboard donut/bar). */
export function subjectAverageSeries(grades: Grade[], subjects: Subject[]): SubjectAverage[] {
  return subjects.map((subject) => {
    const scores = grades.filter((g) => g.subjectId === subject.id && g.score != null).map((g) => g.score as number)
    return { subject: subject.name, average: average(scores) }
  })
}

// ---- Attendance ---------------------------------------------------------

/** Attendance grid for a class on a given date: one row per student. */
export function attendanceByClass(
  attendance: AttendanceRecord[],
  students: Student[],
  classId: number,
  date: string
): { student: Student; record: AttendanceRecord | undefined }[] {
  return studentsInClass(students, classId).map((student) => ({
    student,
    record: attendance.find((a) => a.studentId === student.id && a.date === date),
  }))
}

/** Attendance history for one student (newest first). */
export function attendanceForStudent(attendance: AttendanceRecord[], studentId: number): AttendanceRecord[] {
  return attendance.filter((a) => a.studentId === studentId).sort((a, b) => (a.date < b.date ? 1 : -1))
}

/** Presence rate (%) across all records (or for a single student). */
export function attendanceRate(attendance: AttendanceRecord[], studentId?: number): number {
  const list = studentId != null ? attendance.filter((a) => a.studentId === studentId) : attendance
  if (list.length === 0) return 0
  const present = list.filter((a) => a.status === 'present').length
  return Math.round((present / list.length) * 100)
}

// ---- Tuition ------------------------------------------------------------

export function tuitionForStudent(tuition: Tuition[], studentId: number): Tuition[] {
  return tuition.filter((tt) => tt.studentId === studentId).sort((a, b) => (a.competence < b.competence ? 1 : -1))
}

export function overdueTuition(tuition: Tuition[]): Tuition[] {
  return tuition.filter((tt) => tt.status === 'overdue')
}

/** Default rate (%) = students with any overdue tuition / total students. */
export function defaultRate(tuition: Tuition[], students: Student[]): number {
  if (students.length === 0) return 0
  const inDebt = new Set(tuition.filter((tt) => tt.status === 'overdue').map((tt) => tt.studentId))
  return Math.round((inDebt.size / students.length) * 100)
}

export function revenue(tuition: Tuition[], status?: Tuition['status']): number {
  return tuition.filter((tt) => (status ? tt.status === status : true)).reduce((s, tt) => s + tt.amount, 0)
}

// ---- Dashboard metrics --------------------------------------------------

export interface SchoolMetrics {
  activeStudents: number
  classes: number
  avgAttendance: number
  defaultRate: number
  overallAverage: number
}

export function computeMetrics(
  students: Student[],
  classes: SchoolClass[],
  attendance: AttendanceRecord[],
  grades: Grade[],
  tuition: Tuition[]
): SchoolMetrics {
  const overallScores = grades.filter((g) => g.score != null).map((g) => g.score as number)
  return {
    activeStudents: students.filter((s) => s.status === 'active' || s.status === 'overdue').length,
    classes: classes.length,
    avgAttendance: attendanceRate(attendance),
    defaultRate: defaultRate(tuition, students),
    overallAverage: average(overallScores),
  }
}
