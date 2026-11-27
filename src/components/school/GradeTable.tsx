import { useTranslation } from 'react-i18next'
import { formatScore, average } from '@/lib/format'
import { PASSING_AVERAGE } from '@/data/query'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import type { Grade, Student } from '@/data/types'

interface Props {
  rows: { student: Student; grade: Grade | undefined }[]
  /** called when a cell is committed with a valid score (or null to clear) */
  onChange: (studentId: number, score: number | null) => void
}

/**
 * Editable single-bimester grade entry table. Each row is a student; the score
 * cell is an inline number input clamped to 0–10. Average column reflects the
 * value typed in this bimester (the page owns multi-bimester aggregation).
 */
export default function GradeTable({ rows, onChange }: Props) {
  const { t } = useTranslation()

  function commit(studentId: number, raw: string) {
    if (raw.trim() === '') {
      onChange(studentId, null)
      return
    }
    let n = Number(raw.replace(',', '.'))
    if (Number.isNaN(n)) return
    n = Math.max(0, Math.min(10, Math.round(n * 10) / 10))
    onChange(studentId, n)
  }

  return (
    <div className="surface-card overflow-hidden rounded-xl border">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-themed text-muted">
              <th className="px-5 py-3 font-medium">{t('grades.student')}</th>
              <th className="px-5 py-3 font-medium">{t('grades.score')}</th>
              <th className="px-5 py-3 font-medium">{t('grades.situation')}</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={3} className="px-5 py-10 text-center text-muted">
                  {t('common.noResults')}
                </td>
              </tr>
            )}
            {rows.map(({ student, grade }) => {
              const score = grade?.score ?? null
              const passing = score != null && score >= PASSING_AVERAGE
              return (
                <tr key={student.id} className="border-b border-themed last:border-0">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar src={student.photo} name={student.name} size="sm" />
                      <div>
                        <p className="font-medium text-heading">{student.name}</p>
                        <p className="text-xs text-muted">{student.registration}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <input
                      type="number"
                      min={0}
                      max={10}
                      step={0.1}
                      defaultValue={score ?? ''}
                      key={`${student.id}-${score ?? 'x'}`}
                      onBlur={(e) => commit(student.id, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') (e.target as HTMLInputElement).blur()
                      }}
                      placeholder="—"
                      aria-label={t('grades.score')}
                      className="focus-ring w-20 rounded-lg border border-themed bg-transparent px-3 py-1.5 text-sm text-body"
                    />
                  </td>
                  <td className="px-5 py-3">
                    {score == null ? (
                      <span className="text-muted">—</span>
                    ) : (
                      <Badge color={passing ? 'success' : 'error'}>
                        {passing ? t('grades.passing') : t('grades.failing')}
                      </Badge>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-themed px-5 py-3 text-sm text-muted">
        <span>{t('grades.classAverage')}</span>
        <span className="font-semibold text-heading">
          {formatScore(average(rows.map((r) => r.grade?.score).filter((s): s is number => s != null)))}
        </span>
      </div>
    </div>
  )
}
