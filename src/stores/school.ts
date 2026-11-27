import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  ANNOUNCEMENTS,
  ATTENDANCE,
  CLASSES,
  GRADES,
  STUDENTS,
  SUBJECTS,
  TEACHERS,
  TUITION,
} from '@/data/mock'
import type {
  Announcement,
  AttendanceRecord,
  AttendanceStatus,
  Bimester,
  Grade,
  SchoolClass,
  Student,
  Subject,
  Teacher,
  Tuition,
} from '@/data/types'

const PEOPLE_IDS = ['1500648767791-00dcc994a43e', '1494790108377-be9c29b29330', '1507003211169-0a1dd7228f2d', '1438761681033-6461ffad8d80', '1633332755192-727a05c4013d', '1573496359142-b8d87734a5a2']
function imgHash(s: string): number { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h }
const photo = (seed: string) => `https://images.unsplash.com/photo-${PEOPLE_IDS[imgHash(`sc-${seed}`) % PEOPLE_IDS.length]}?w=160&h=160&fit=crop&q=70&auto=format`

/** Persisted UI filters (Alunos list). */
export interface StudentListFilters {
  query: string
  classId: number | ''
  status: string
}

interface SchoolState {
  students: Student[]
  classes: SchoolClass[]
  teachers: Teacher[]
  subjects: Subject[]
  grades: Grade[]
  attendance: AttendanceRecord[]
  tuition: Tuition[]
  announcements: Announcement[]

  filters: StudentListFilters

  // Students
  addStudent: (s: Omit<Student, 'id' | 'photo'>) => Student
  updateStudent: (id: number, patch: Partial<Student>) => void
  removeStudent: (id: number) => void

  // Classes
  addClass: (c: Omit<SchoolClass, 'id'>) => SchoolClass
  updateClass: (id: number, patch: Partial<SchoolClass>) => void

  // Teachers
  addTeacher: (t: Omit<Teacher, 'id' | 'photo'>) => Teacher
  updateTeacher: (id: number, patch: Partial<Teacher>) => void
  removeTeacher: (id: number) => void

  // Grades
  setGrade: (studentId: number, subjectId: number, bimester: Bimester, score: number | null) => void

  // Attendance
  setAttendance: (studentId: number, date: string, status: AttendanceStatus) => void

  // Tuition
  registerPayment: (tuitionId: number) => void

  // Filters
  setFilters: (patch: Partial<StudentListFilters>) => void
  resetFilters: () => void

  reset: () => void
}

let seq = 1000
const nextId = () => ++seq

const DEFAULT_FILTERS: StudentListFilters = { query: '', classId: '', status: '' }

export const useSchoolStore = create<SchoolState>()(
  persist(
    (set, get) => ({
      students: STUDENTS,
      classes: CLASSES,
      teachers: TEACHERS,
      subjects: SUBJECTS,
      grades: GRADES,
      attendance: ATTENDANCE,
      tuition: TUITION,
      announcements: ANNOUNCEMENTS,

      filters: DEFAULT_FILTERS,

      addStudent(s) {
        const id = nextId()
        const student: Student = { ...s, id, photo: photo(`s${id}`) }
        set({ students: [student, ...get().students] })
        return student
      },
      updateStudent(id, patch) {
        set({ students: get().students.map((s) => (s.id === id ? { ...s, ...patch } : s)) })
      },
      removeStudent(id) {
        set({ students: get().students.filter((s) => s.id !== id) })
      },

      addClass(c) {
        const id = nextId()
        const cls: SchoolClass = { ...c, id }
        set({ classes: [...get().classes, cls] })
        return cls
      },
      updateClass(id, patch) {
        set({ classes: get().classes.map((c) => (c.id === id ? { ...c, ...patch } : c)) })
      },

      addTeacher(t) {
        const id = nextId()
        const teacher: Teacher = { ...t, id, photo: photo(`t${id}`) }
        set({ teachers: [teacher, ...get().teachers] })
        return teacher
      },
      updateTeacher(id, patch) {
        set({ teachers: get().teachers.map((t) => (t.id === id ? { ...t, ...patch } : t)) })
      },
      removeTeacher(id) {
        set({ teachers: get().teachers.filter((t) => t.id !== id) })
      },

      setGrade(studentId, subjectId, bimester, score) {
        const exists = get().grades.some(
          (g) => g.studentId === studentId && g.subjectId === subjectId && g.bimester === bimester
        )
        if (exists) {
          set({
            grades: get().grades.map((g) =>
              g.studentId === studentId && g.subjectId === subjectId && g.bimester === bimester
                ? { ...g, score }
                : g
            ),
          })
        } else {
          set({ grades: [...get().grades, { studentId, subjectId, bimester, score }] })
        }
      },

      setAttendance(studentId, date, status) {
        const exists = get().attendance.some((a) => a.studentId === studentId && a.date === date)
        if (exists) {
          set({
            attendance: get().attendance.map((a) =>
              a.studentId === studentId && a.date === date ? { ...a, status } : a
            ),
          })
        } else {
          set({ attendance: [...get().attendance, { studentId, date, status }] })
        }
      },

      registerPayment(tuitionId) {
        const today = new Date().toISOString().slice(0, 10)
        set({
          tuition: get().tuition.map((tt) =>
            tt.id === tuitionId ? { ...tt, status: 'paid', paidAt: today } : tt
          ),
        })
      },

      setFilters(patch) {
        set({ filters: { ...get().filters, ...patch } })
      },
      resetFilters() {
        set({ filters: DEFAULT_FILTERS })
      },

      reset() {
        set({
          students: STUDENTS,
          classes: CLASSES,
          teachers: TEACHERS,
          subjects: SUBJECTS,
          grades: GRADES,
          attendance: ATTENDANCE,
          tuition: TUITION,
          announcements: ANNOUNCEMENTS,
          filters: DEFAULT_FILTERS,
        })
      },
    }),
    {
      name: 'sc-school',
      // Persist mutable domain data + filters so demo edits and filter choices survive reloads.
      partialize: (s) => ({
        students: s.students,
        classes: s.classes,
        teachers: s.teachers,
        grades: s.grades,
        attendance: s.attendance,
        tuition: s.tuition,
        filters: s.filters,
      }),
    }
  )
)
