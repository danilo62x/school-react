import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useSchoolStore } from '@/stores/school'
import { useUiStore } from '@/stores/ui'
import { revenue, defaultRate, studentName } from '@/data/query'
import { formatCurrency } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader'
import StatsCard from '@/components/ui/StatsCard'
import TuitionRow from '@/components/school/TuitionRow'
import { selectCls } from '@/components/school/FilterBar'
import type { TuitionStatus } from '@/data/types'

const STATUSES: TuitionStatus[] = ['paid', 'pending', 'overdue']

export default function FinancePage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('finance.title'))
  const lang = i18n.language
  const tuition = useSchoolStore((s) => s.tuition)
  const students = useSchoolStore((s) => s.students)
  const registerPayment = useSchoolStore((s) => s.registerPayment)
  const notify = useUiStore((s) => s.notifySuccess)

  const [statusFilter, setStatusFilter] = useState('')
  const [competence, setCompetence] = useState('')

  const competences = useMemo(
    () => Array.from(new Set(tuition.map((t) => t.competence))).sort().reverse(),
    [tuition]
  )

  const rows = useMemo(
    () =>
      tuition
        .filter((tt) => (statusFilter ? tt.status === statusFilter : true))
        .filter((tt) => (competence ? tt.competence === competence : true))
        .sort((a, b) => (a.competence < b.competence ? 1 : -1)),
    [tuition, statusFilter, competence]
  )

  return (
    <>
      <PageHeader title={t('finance.title')} subtitle={t('finance.subtitle')} />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard title={t('finance.kpis.received')} value={formatCurrency(revenue(tuition, 'paid'), lang)} icon="dollar" accent="success" />
        <StatsCard title={t('finance.kpis.pending')} value={formatCurrency(revenue(tuition, 'pending'), lang)} icon="clock" accent="warning" />
        <StatsCard title={t('finance.kpis.overdue')} value={formatCurrency(revenue(tuition, 'overdue'), lang)} icon="alert-triangle" accent="error" />
        <StatsCard title={t('finance.kpis.defaultRate')} value={`${defaultRate(tuition, students)}%`} icon="percent" accent="brand" />
      </div>

      <div className="mt-6 mb-4 flex flex-wrap gap-3">
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={selectCls}>
          <option value="">{t('finance.filters.allStatuses')}</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{t(`finance.statuses.${s}`)}</option>
          ))}
        </select>
        <select value={competence} onChange={(e) => setCompetence(e.target.value)} className={selectCls}>
          <option value="">{t('finance.filters.allCompetences')}</option>
          {competences.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="surface-card overflow-hidden rounded-xl border">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-themed text-muted">
                <th className="px-5 py-3 font-medium">{t('finance.columns.student')}</th>
                <th className="px-5 py-3 font-medium">{t('finance.columns.competence')}</th>
                <th className="px-5 py-3 font-medium">{t('finance.columns.amount')}</th>
                <th className="px-5 py-3 font-medium">{t('finance.columns.dueDate')}</th>
                <th className="px-5 py-3 font-medium">{t('finance.columns.status')}</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-muted">{t('common.noResults')}</td>
                </tr>
              )}
              {rows.slice(0, 40).map((tt) => (
                <TuitionRow
                  key={tt.id}
                  tuition={tt}
                  studentName={studentName(students, tt.studentId)}
                  lang={lang}
                  onPay={() => { registerPayment(tt.id); notify(t('finance.paymentRegistered')) }}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
