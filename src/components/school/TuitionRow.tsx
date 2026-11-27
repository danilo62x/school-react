import { useTranslation } from 'react-i18next'
import { formatCurrency, formatCompetence, formatDate } from '@/lib/format'
import { TuitionStatusPill } from './StatusPill'
import type { Tuition } from '@/data/types'

interface Props {
  tuition: Tuition
  studentName: string
  lang: string
  onPay?: () => void
}

export default function TuitionRow({ tuition, studentName, lang, onPay }: Props) {
  const { t } = useTranslation()
  return (
    <tr className="border-b border-themed last:border-0">
      <td className="px-5 py-3 font-medium text-heading">{studentName}</td>
      <td className="px-5 py-3 text-body">{formatCompetence(tuition.competence, lang)}</td>
      <td className="px-5 py-3 font-semibold text-heading">{formatCurrency(tuition.amount, lang)}</td>
      <td className="px-5 py-3 text-muted">{formatDate(tuition.dueDate, lang)}</td>
      <td className="px-5 py-3">
        <TuitionStatusPill status={tuition.status} />
      </td>
      <td className="px-5 py-3 text-right">
        {tuition.status !== 'paid' && onPay ? (
          <button
            type="button"
            onClick={onPay}
            className="rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-brand-600"
          >
            {t('finance.registerPayment')}
          </button>
        ) : tuition.paidAt ? (
          <span className="text-xs text-muted">{formatDate(tuition.paidAt, lang)}</span>
        ) : null}
      </td>
    </tr>
  )
}
