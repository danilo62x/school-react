import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { useSchoolStore } from '@/stores/school'
import {
  className as classNameOf,
  reportCard,
  studentOverall,
  attendanceForStudent,
  attendanceRate,
  tuitionForStudent,
} from '@/data/query'
import { formatDate, formatCurrency, formatCompetence, ageFrom } from '@/lib/format'
import Avatar from '@/components/ui/Avatar'
import Tabs from '@/components/ui/Tabs'
import IconBase from '@/components/ui/IconBase'
import ReportCard from './ReportCard'
import { StudentStatusPill, TuitionStatusPill } from './StatusPill'
import type { AttendanceStatus, Student } from '@/data/types'

interface Props {
  student: Student | null
  onClose: () => void
}

const ATT_COLOR: Record<AttendanceStatus, string> = {
  present: 'text-success-600',
  absent: 'text-error-600',
  justified: 'text-warning-600',
}

export default function StudentDrawer({ student, onClose }: Props) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const [tab, setTab] = useState(0)
  const classes = useSchoolStore((s) => s.classes)
  const subjects = useSchoolStore((s) => s.subjects)
  const grades = useSchoolStore((s) => s.grades)
  const attendance = useSchoolStore((s) => s.attendance)
  const tuition = useSchoolStore((s) => s.tuition)

  useEffect(() => {
    if (!student) return
    setTab(0)
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [student, onClose])

  if (!student) return null

  const cls = classes.find((c) => c.id === student.classId)
  const info = (
    <dl className="space-y-3 text-sm">
      <Row label={t('students.registration')} value={student.registration} />
      <Row label={t('students.class')} value={classNameOf(classes, student.classId)} />
      <Row label={t('students.birthDate')} value={`${formatDate(student.birthDate, lang)} (${ageFrom(student.birthDate)})`} />
      <Row label={t('students.enrolledAt')} value={formatDate(student.enrolledAt, lang)} />
      <Row label={t('students.phone')} value={student.phone} />
      <Row label={t('students.email')} value={student.email} />
    </dl>
  )

  const guardian = (
    <dl className="space-y-3 text-sm">
      <Row label={t('students.guardian.name')} value={student.guardian.name} />
      <Row label={t('students.guardian.relation')} value={t(`students.relations.${student.guardian.relation}`)} />
      <Row label={t('students.guardian.phone')} value={student.guardian.phone} />
      <Row label={t('students.guardian.email')} value={student.guardian.email} />
    </dl>
  )

  const gradesTab = cls ? (
    <ReportCard rows={reportCard(grades, student, cls, subjects)} overall={studentOverall(grades, student.id)} />
  ) : (
    <p className="text-sm text-muted">{t('common.noResults')}</p>
  )

  const history = attendanceForStudent(attendance, student.id)
  const attTab = (
    <div>
      <div className="mb-4 flex items-center gap-2 rounded-xl border border-themed p-4">
        <IconBase name="calendar-check" size={20} className="text-brand-500" />
        <span className="text-sm text-muted">{t('attendance.rate')}</span>
        <span className="ml-auto text-lg font-bold text-heading">{attendanceRate(attendance, student.id)}%</span>
      </div>
      <ul className="divide-y divide-themed text-sm">
        {history.slice(0, 12).map((a) => (
          <li key={a.date} className="flex items-center justify-between py-2.5">
            <span className="text-body">{formatDate(a.date, lang)}</span>
            <span className={`font-medium ${ATT_COLOR[a.status]}`}>{t(`attendance.statuses.${a.status}`)}</span>
          </li>
        ))}
      </ul>
    </div>
  )

  const financeTab = (
    <ul className="divide-y divide-themed text-sm">
      {tuitionForStudent(tuition, student.id).map((tt) => (
        <li key={tt.id} className="flex items-center justify-between py-3">
          <div>
            <p className="font-medium text-heading">{formatCompetence(tt.competence, lang)}</p>
            <p className="text-xs text-muted">{formatCurrency(tt.amount, lang)}</p>
          </div>
          <TuitionStatusPill status={tt.status} />
        </li>
      ))}
    </ul>
  )

  return createPortal(
    <div className="fixed inset-0 z-[80] flex justify-end bg-gray-900/60 backdrop-blur-sm" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="surface-card flex h-full w-full max-w-md flex-col border-l shadow-theme-xl">
        <header className="flex items-start gap-4 border-b border-themed p-5">
          <Avatar src={student.photo} name={student.name} size="lg" />
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-lg font-semibold text-heading">{student.name}</h3>
            <p className="text-xs text-muted">{student.registration}</p>
            <div className="mt-2">
              <StudentStatusPill status={student.status} />
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label={t('common.close')} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
            <IconBase name="x" size={20} />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto p-5">
          <Tabs
            value={tab}
            onChange={setTab}
            tabs={[
              { label: t('students.tabs.info'), icon: 'user', content: info },
              { label: t('students.tabs.guardian'), icon: 'users', content: guardian },
              { label: t('students.tabs.grades'), icon: 'book', content: gradesTab },
              { label: t('students.tabs.attendance'), icon: 'calendar-check', content: attTab },
              { label: t('students.tabs.finance'), icon: 'dollar', content: financeTab },
            ]}
          />
        </div>
      </div>
    </div>,
    document.body
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-medium text-heading">{value}</dd>
    </div>
  )
}
