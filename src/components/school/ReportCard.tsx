import { useTranslation } from 'react-i18next'
import { formatScore } from '@/lib/format'
import type { ReportRow } from '@/data/query'
import type { Bimester } from '@/data/types'
import Badge from '@/components/ui/Badge'

interface Props {
  rows: ReportRow[]
  overall: number
}

const BIMESTERS: Bimester[] = [1, 2, 3, 4]

/** Boletim — read-only grades grid (subject × bimester) with averages. */
export default function ReportCard({ rows, overall }: Props) {
  const { t } = useTranslation()
  return (
    <div className="surface-card overflow-hidden rounded-xl border">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-themed text-muted">
              <th className="px-5 py-3 font-medium">{t('grades.subject')}</th>
              {BIMESTERS.map((b) => (
                <th key={b} className="px-3 py-3 text-center font-medium">
                  {t('grades.bimesterShort', { n: b })}
                </th>
              ))}
              <th className="px-3 py-3 text-center font-medium">{t('grades.average')}</th>
              <th className="px-5 py-3 font-medium">{t('grades.situation')}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.subject.id} className="border-b border-themed last:border-0">
                <td className="px-5 py-3 font-medium text-heading">{row.subject.name}</td>
                {BIMESTERS.map((b) => (
                  <td key={b} className="px-3 py-3 text-center text-body">
                    {formatScore(row.byBimester[b])}
                  </td>
                ))}
                <td className="px-3 py-3 text-center font-semibold text-heading">{formatScore(row.average)}</td>
                <td className="px-5 py-3">
                  <Badge color={row.passing ? 'success' : 'error'}>
                    {row.passing ? t('grades.passing') : t('grades.failing')}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-themed px-5 py-3">
        <span className="text-sm text-muted">{t('grades.overallAverage')}</span>
        <span className="text-lg font-bold text-heading">{formatScore(overall)}</span>
      </div>
    </div>
  )
}
