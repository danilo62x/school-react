import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useSchoolStore } from '@/stores/school'
import { useUiStore } from '@/stores/ui'
import { ATTENDANCE_DATES } from '@/data/mock'
import { attendanceByClass } from '@/data/query'
import { formatDate } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader'
import { selectCls } from '@/components/school/FilterBar'
import AttendanceGrid from '@/components/school/AttendanceGrid'
import IconBase from '@/components/ui/IconBase'

export default function AttendancePage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('attendance.title'))
  const lang = i18n.language
  const classes = useSchoolStore((s) => s.classes)
  const students = useSchoolStore((s) => s.students)
  const attendance = useSchoolStore((s) => s.attendance)
  const setAttendance = useSchoolStore((s) => s.setAttendance)
  const notify = useUiStore((s) => s.notifySuccess)

  const [classId, setClassId] = useState(classes[0]?.id ?? 0)
  const [date, setDate] = useState(ATTENDANCE_DATES[ATTENDANCE_DATES.length - 1])

  const rows = useMemo(
    () => attendanceByClass(attendance, students, classId, date),
    [attendance, students, classId, date]
  )

  const summary = useMemo(() => {
    const present = rows.filter((r) => (r.record?.status ?? 'present') === 'present').length
    const absent = rows.filter((r) => r.record?.status === 'absent').length
    const justified = rows.filter((r) => r.record?.status === 'justified').length
    return { present, absent, justified, total: rows.length }
  }, [rows])

  return (
    <>
      <PageHeader title={t('attendance.title')} subtitle={t('attendance.subtitle')} />

      <div className="mb-4 flex flex-wrap gap-3">
        <select value={classId} onChange={(e) => setClassId(Number(e.target.value))} className={selectCls}>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <select value={date} onChange={(e) => setDate(e.target.value)} className={selectCls}>
          {ATTENDANCE_DATES.map((d) => (
            <option key={d} value={d}>{formatDate(d, lang)}</option>
          ))}
        </select>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Summary icon="users" color="text-brand-500" label={t('attendance.total')} value={summary.total} />
        <Summary icon="check" color="text-success-600" label={t('attendance.statuses.present')} value={summary.present} />
        <Summary icon="x" color="text-error-600" label={t('attendance.statuses.absent')} value={summary.absent} />
        <Summary icon="file-text" color="text-warning-600" label={t('attendance.statuses.justified')} value={summary.justified} />
      </div>

      <AttendanceGrid
        rows={rows}
        onChange={(studentId, status) => {
          setAttendance(studentId, date, status)
          notify(t('attendance.saved'))
        }}
      />
    </>
  )
}

function Summary({ icon, color, label, value }: { icon: string; color: string; label: string; value: number }) {
  return (
    <div className="surface-card flex items-center gap-3 rounded-xl border p-4">
      <IconBase name={icon} size={20} className={color} />
      <div>
        <p className="text-lg font-bold text-heading">{value}</p>
        <p className="text-xs text-muted">{label}</p>
      </div>
    </div>
  )
}
