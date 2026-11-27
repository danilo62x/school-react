import { useTranslation } from 'react-i18next'
import Badge from '@/components/ui/Badge'
import type { StudentStatus, TuitionStatus } from '@/data/types'

const STUDENT_COLOR: Record<StudentStatus, 'success' | 'error' | 'gray'> = {
  active: 'success',
  overdue: 'error',
  transferred: 'gray',
}

const TUITION_COLOR: Record<TuitionStatus, 'success' | 'warning' | 'error'> = {
  paid: 'success',
  pending: 'warning',
  overdue: 'error',
}

export function StudentStatusPill({ status }: { status: StudentStatus }) {
  const { t } = useTranslation()
  return (
    <Badge color={STUDENT_COLOR[status]} dot>
      {t(`students.statuses.${status}`)}
    </Badge>
  )
}

export function TuitionStatusPill({ status }: { status: TuitionStatus }) {
  const { t } = useTranslation()
  return (
    <Badge color={TUITION_COLOR[status]} dot>
      {t(`finance.statuses.${status}`)}
    </Badge>
  )
}
