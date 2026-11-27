import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { ApexOptions } from 'apexcharts'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useSchoolStore } from '@/stores/school'
import { ENROLLMENT_SERIES } from '@/data/mock'
import { computeMetrics, subjectAverageSeries, overdueTuition, studentName } from '@/data/query'
import { formatCurrency, formatCompetence } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader'
import StatsCard from '@/components/ui/StatsCard'
import ApexChart from '@/components/ui/ApexChart'
import IconBase from '@/components/ui/IconBase'
import Badge from '@/components/ui/Badge'

const KIND_COLOR = { info: 'brand', event: 'success', warning: 'warning' } as const

export default function DashboardPage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('dashboard.title'))
  const lang = i18n.language
  const user = useAuthStore((s) => s.user)
  const students = useSchoolStore((s) => s.students)
  const classes = useSchoolStore((s) => s.classes)
  const attendance = useSchoolStore((s) => s.attendance)
  const grades = useSchoolStore((s) => s.grades)
  const tuition = useSchoolStore((s) => s.tuition)
  const announcements = useSchoolStore((s) => s.announcements)

  const m = computeMetrics(students, classes, attendance, grades, tuition)
  const subjAvg = subjectAverageSeries(grades, useSchoolStore((s) => s.subjects))
  const overdue = overdueTuition(tuition)

  const enrollmentOptions: ApexOptions = {
    chart: { type: 'area' },
    xaxis: { categories: ENROLLMENT_SERIES.categories },
    fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
    colors: ['#465fff'],
  }

  const subjectOptions: ApexOptions = {
    chart: { type: 'bar' },
    plotOptions: { bar: { horizontal: true, borderRadius: 4, barHeight: '60%', distributed: true } },
    xaxis: { categories: subjAvg.map((s) => s.subject), max: 10 },
    legend: { show: false },
    dataLabels: { enabled: true },
    colors: ['#465fff', '#12b76a', '#f79009', '#f04438', '#0ba5ec', '#7592ff', '#039855', '#dc6803'],
  }

  return (
    <>
      <PageHeader title={t('dashboard.title')} subtitle={t('dashboard.welcome', { name: user?.name ?? '' })} />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard title={t('dashboard.kpis.activeStudents')} value={m.activeStudents} icon="graduation-cap" accent="brand" trend="up" trendValue="4%" />
        <StatsCard title={t('dashboard.kpis.classes')} value={m.classes} icon="users" accent="info" />
        <StatsCard title={t('dashboard.kpis.avgAttendance')} value={`${m.avgAttendance}%`} icon="calendar-check" accent="success" trend="up" trendValue="2%" />
        <StatsCard title={t('dashboard.kpis.defaultRate')} value={`${m.defaultRate}%`} icon="alert-triangle" accent="error" trend="down" trendValue="1%" />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="surface-card rounded-2xl border p-5 xl:col-span-2">
          <h3 className="text-base font-semibold text-heading">{t('dashboard.enrollmentTitle')}</h3>
          <div className="mt-4">
            <ApexChart
              type="area"
              height={300}
              series={[{ name: t('dashboard.enrollmentLegend'), data: ENROLLMENT_SERIES.enrollments }]}
              options={enrollmentOptions}
            />
          </div>
        </div>

        <div className="surface-card rounded-2xl border p-5">
          <h3 className="text-base font-semibold text-heading">{t('dashboard.overallTitle')}</h3>
          <div className="mt-6 flex flex-col items-center">
            <div className="text-5xl font-bold text-brand-500">{m.overallAverage.toFixed(1)}</div>
            <p className="mt-2 text-sm text-muted">{t('dashboard.overallDesc')}</p>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="surface-card rounded-2xl border p-5 xl:col-span-2">
          <h3 className="text-base font-semibold text-heading">{t('dashboard.subjectAvgTitle')}</h3>
          <div className="mt-4">
            <ApexChart type="bar" height={320} series={[{ name: t('grades.average'), data: subjAvg.map((s) => s.average) }]} options={subjectOptions} />
          </div>
        </div>

        <div className="surface-card rounded-2xl border p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-heading">{t('dashboard.announcements')}</h3>
          </div>
          <ul className="mt-4 space-y-4">
            {announcements.slice(0, 4).map((a) => (
              <li key={a.id} className="border-b border-themed pb-3 last:border-0 last:pb-0">
                <div className="flex items-center gap-2">
                  <Badge color={KIND_COLOR[a.kind]}>{t(`announcements.kinds.${a.kind}`)}</Badge>
                  <span className="text-xs text-muted">{a.author}</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-heading">{a.title}</p>
                <p className="mt-0.5 text-xs text-muted">{a.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 surface-card rounded-2xl border p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-heading">{t('dashboard.overdueTitle')}</h3>
          <Link to="/app/financeiro" className="text-sm font-medium text-brand-600 hover:text-brand-700">{t('common.viewAll')}</Link>
        </div>
        {overdue.length === 0 ? (
          <p className="mt-6 text-center text-sm text-muted">{t('dashboard.noOverdue')}</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-themed text-muted">
                  <th className="pb-2 pr-4 font-medium">{t('finance.columns.student')}</th>
                  <th className="pb-2 pr-4 font-medium">{t('finance.columns.competence')}</th>
                  <th className="pb-2 text-right font-medium">{t('finance.columns.amount')}</th>
                </tr>
              </thead>
              <tbody>
                {overdue.slice(0, 6).map((tt) => (
                  <tr key={tt.id} className="border-b border-themed last:border-0">
                    <td className="py-3 pr-4 font-medium text-heading">{studentName(students, tt.studentId)}</td>
                    <td className="py-3 pr-4 text-muted">{formatCompetence(tt.competence, lang)}</td>
                    <td className="py-3 text-right font-semibold text-error-600">{formatCurrency(tt.amount, lang)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  )
}
