import { useTranslation } from 'react-i18next'
import Avatar from '@/components/ui/Avatar'
import IconBase from '@/components/ui/IconBase'
import type { AttendanceRecord, AttendanceStatus, Student } from '@/data/types'

interface Props {
  rows: { student: Student; record: AttendanceRecord | undefined }[]
  onChange: (studentId: number, status: AttendanceStatus) => void
}

const OPTIONS: { value: AttendanceStatus; icon: string; active: string }[] = [
  { value: 'present', icon: 'check', active: 'bg-success-500 text-white border-success-500' },
  { value: 'absent', icon: 'x', active: 'bg-error-500 text-white border-error-500' },
  { value: 'justified', icon: 'file-text', active: 'bg-warning-500 text-white border-warning-500' },
]

/** Per-class attendance roll for one date — toggle present/absent/justified. */
export default function AttendanceGrid({ rows, onChange }: Props) {
  const { t } = useTranslation()
  return (
    <div className="surface-card overflow-hidden rounded-xl border">
      <ul className="divide-y divide-themed">
        {rows.length === 0 && <li className="px-5 py-10 text-center text-muted">{t('common.noResults')}</li>}
        {rows.map(({ student, record }) => {
          const status = record?.status ?? 'present'
          return (
            <li key={student.id} className="flex items-center gap-3 px-5 py-3">
              <Avatar src={student.photo} name={student.name} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-heading">{student.name}</p>
                <p className="text-xs text-muted">{student.registration}</p>
              </div>
              <div className="flex items-center gap-1.5">
                {OPTIONS.map((opt) => {
                  const active = status === opt.value
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onChange(student.id, opt.value)}
                      title={t(`attendance.statuses.${opt.value}`)}
                      aria-pressed={active}
                      className={`flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition ${
                        active ? opt.active : 'border-themed text-muted hover:text-heading'
                      }`}
                    >
                      <IconBase name={opt.icon} size={14} strokeWidth={2.4} />
                      <span className="hidden sm:inline">{t(`attendance.statuses.${opt.value}`)}</span>
                    </button>
                  )
                })}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
