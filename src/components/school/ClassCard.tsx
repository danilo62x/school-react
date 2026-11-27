import { useTranslation } from 'react-i18next'
import IconBase from '@/components/ui/IconBase'
import Badge from '@/components/ui/Badge'
import type { SchoolClass } from '@/data/types'

interface Props {
  cls: SchoolClass
  teacherName: string
  studentCount: number
  onClick?: () => void
}

const SHIFT_COLOR = { morning: 'warning', afternoon: 'brand', evening: 'gray' } as const

export default function ClassCard({ cls, teacherName, studentCount, onClick }: Props) {
  const { t } = useTranslation()
  return (
    <button
      type="button"
      onClick={onClick}
      className="surface-card flex w-full flex-col rounded-2xl border p-5 text-left transition hover:shadow-theme-md"
    >
      <div className="flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
          <IconBase name="users" size={22} />
        </span>
        <Badge color={SHIFT_COLOR[cls.shift]}>{t(`classes.shifts.${cls.shift}`)}</Badge>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-heading">{cls.name}</h3>
      <p className="text-sm text-muted">{cls.grade}</p>
      <dl className="mt-4 space-y-1.5 text-sm">
        <div className="flex items-center gap-2 text-muted">
          <IconBase name="award" size={15} /> {teacherName}
        </div>
        <div className="flex items-center gap-2 text-muted">
          <IconBase name="building" size={15} /> {cls.room}
        </div>
        <div className="flex items-center gap-2 text-muted">
          <IconBase name="graduation-cap" size={15} /> {t('classes.studentCount', { count: studentCount })}
        </div>
      </dl>
    </button>
  )
}
