import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import IconBase from '@/components/ui/IconBase'

const LEVELS = [
  { icon: 'book-open', key: 'infantil', subjects: ['Linguagem', 'Psicomotricidade', 'Música', 'Arte'] },
  { icon: 'book', key: 'fundamental', subjects: ['Português', 'Matemática', 'Ciências', 'História', 'Geografia', 'Inglês'] },
  { icon: 'graduation-cap', key: 'medio', subjects: ['Linguagens', 'Matemática', 'Ciências da Natureza', 'Ciências Humanas', 'Eletivas'] },
]

export default function CoursesPage() {
  const { t } = useTranslation()
  usePageTitle(t('courses.title'))

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold text-heading sm:text-4xl">{t('courses.title')}</h1>
        <p className="mt-3 text-muted">{t('courses.subtitle')}</p>
      </div>

      <div className="mt-12 space-y-6">
        {LEVELS.map((l) => (
          <div key={l.key} className="surface-card grid gap-6 rounded-2xl border p-6 md:grid-cols-[auto_1fr] md:p-8">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
              <IconBase name={l.icon} size={28} />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-xl font-bold text-heading">{t(`landing.levels.items.${l.key}.title`)}</h2>
                <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-600 dark:bg-brand-500/15">
                  {t(`landing.levels.items.${l.key}.range`)}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted">{t(`courses.items.${l.key}`)}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {l.subjects.map((s) => (
                  <span key={s} className="rounded-lg border border-themed px-3 py-1.5 text-xs text-body">{s}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 overflow-hidden rounded-3xl bg-brand-500 px-6 py-12 text-center">
        <h2 className="text-2xl font-bold text-white">{t('courses.ctaTitle')}</h2>
        <p className="mx-auto mt-2 max-w-lg text-brand-50">{t('courses.ctaDesc')}</p>
        <Link to="/registro" className="mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-white px-6 text-sm font-semibold text-brand-600 hover:bg-brand-50">
          {t('landing.cta.enroll')}
        </Link>
      </div>
    </div>
  )
}
