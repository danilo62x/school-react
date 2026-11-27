import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import IconBase from '@/components/ui/IconBase'

const LEVELS = [
  { icon: 'book-open', key: 'infantil' },
  { icon: 'book', key: 'fundamental' },
  { icon: 'graduation-cap', key: 'medio' },
]

const FEATURES = [
  { icon: 'award', key: 'faculty' },
  { icon: 'users', key: 'classes' },
  { icon: 'building', key: 'structure' },
  { icon: 'calendar-check', key: 'integral' },
  { icon: 'globe', key: 'bilingual' },
  { icon: 'shield-check', key: 'safety' },
]

const STATS = [
  { value: '1.2k', key: 'students' },
  { value: '38', key: 'years' },
  { value: '98%', key: 'approval' },
  { value: '85+', key: 'teachers' },
]

const TESTIMONIALS = ['t1', 't2', 't3']

export default function LandingPage() {
  const { t } = useTranslation()
  usePageTitle()

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-500/10" />
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-themed bg-card-bg px-3 py-1 text-xs font-medium text-brand-600 surface-card">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              {t('landing.hero.badge')}
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-heading sm:text-5xl lg:text-6xl">
              {t('landing.hero.title')}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">{t('landing.hero.subtitle')}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/registro"
                className="flex h-12 items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-semibold text-white shadow-theme-md transition hover:bg-brand-600"
              >
                {t('landing.hero.ctaPrimary')}
                <IconBase name="arrow-right" size={18} />
              </Link>
              <Link
                to="/contato"
                className="flex h-12 items-center justify-center rounded-lg border border-themed bg-card-bg px-6 text-sm font-semibold text-body transition hover:bg-gray-50 surface-card dark:hover:bg-gray-800"
              >
                {t('landing.hero.ctaSecondary')}
              </Link>
            </div>
            <p className="mt-4 text-xs text-muted">{t('landing.hero.note')}</p>
          </div>

          {/* Stats band */}
          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.key} className="surface-card rounded-2xl border p-5 text-center">
                <p className="text-2xl font-bold text-heading sm:text-3xl">{s.value}</p>
                <p className="mt-1 text-xs text-muted">{t(`landing.stats.${s.key}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Levels */}
      <section id="levels" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-heading">{t('landing.levels.title')}</h2>
          <p className="mt-3 text-muted">{t('landing.levels.subtitle')}</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {LEVELS.map((l) => (
            <div key={l.key} className="surface-card rounded-2xl border p-6 transition hover:shadow-theme-md">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                <IconBase name={l.icon} size={24} />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-heading">{t(`landing.levels.items.${l.key}.title`)}</h3>
              <p className="mt-1 text-xs font-medium text-brand-600">{t(`landing.levels.items.${l.key}.range`)}</p>
              <p className="mt-2 text-sm text-muted">{t(`landing.levels.items.${l.key}.desc`)}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/cursos" className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700">
            {t('landing.levels.seeAll')} <IconBase name="arrow-right" size={16} />
          </Link>
        </div>
      </section>

      {/* Features / diferenciais */}
      <section id="features" className="border-y border-themed bg-card-bg surface-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-heading">{t('landing.features.title')}</h2>
            <p className="mt-3 text-muted">{t('landing.features.subtitle')}</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.key} className="rounded-2xl border border-themed p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                  <IconBase name={f.icon} size={24} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-heading">{t(`landing.features.items.${f.key}.title`)}</h3>
                <p className="mt-2 text-sm text-muted">{t(`landing.features.items.${f.key}.desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-heading">{t('landing.testimonials.title')}</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((q, i) => (
            <figure key={q} className="surface-card rounded-2xl border p-6">
              <div className="flex gap-1 text-warning-500">
                {Array.from({ length: 5 }).map((_, s) => (
                  <IconBase key={s} name="star" size={16} className="fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm text-body">"{t(`landing.testimonials.items.${q}.quote`)}"</blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                <img src={`https://images.unsplash.com/photo-${ ['1500648767791-00dcc994a43e','1494790108377-be9c29b29330','1507003211169-0a1dd7228f2d','1438761681033-6461ffad8d80'][i % 4] }?w=64&h=64&fit=crop&q=70&auto=format`} alt="" className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-heading">{t(`landing.testimonials.items.${q}.author`)}</p>
                  <p className="text-xs text-muted">{t(`landing.testimonials.items.${q}.role`)}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-brand-500 px-6 py-14 text-center">
          <h2 className="text-3xl font-bold text-white">{t('landing.cta.title')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-brand-50">{t('landing.cta.subtitle')}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/registro" className="inline-flex h-12 items-center justify-center rounded-lg bg-white px-6 text-sm font-semibold text-brand-600 transition hover:bg-brand-50">
              {t('landing.cta.enroll')}
            </Link>
            <Link to="/contato" className="inline-flex h-12 items-center justify-center rounded-lg border border-white/40 px-6 text-sm font-semibold text-white transition hover:bg-white/10">
              {t('landing.cta.visit')}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
