import { useTranslation } from 'react-i18next'
import Avatar from '@/components/ui/Avatar'
import IconBase from '@/components/ui/IconBase'
import { StudentStatusPill } from './StatusPill'
import type { Student } from '@/data/types'

interface Props {
  student: Student
  className?: string
  onClick?: () => void
}

export default function StudentCard({ student, className, onClick }: Props) {
  const { t } = useTranslation()
  return (
    <button
      type="button"
      onClick={onClick}
      className="surface-card flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition hover:shadow-theme-md"
    >
      <Avatar src={student.photo} name={student.name} size="lg" />
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-heading">{student.name}</p>
        <p className="text-xs text-muted">
          {t('students.registration')}: {student.registration}
        </p>
        {className && (
          <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted">
            <IconBase name="users" size={13} /> {className}
          </p>
        )}
      </div>
      <StudentStatusPill status={student.status} />
    </button>
  )
}
