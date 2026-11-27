import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import IconBase from '@/components/ui/IconBase'

const VALUES = [
  { icon: 'award', key: 'excellence' },
  { icon: 'heart-pulse', key: 'care' },
  { icon: 'globe', key: 'citizenship' },
  { icon: 'shield-check', key: 'safety' },
]

export default function AboutPage() {
  const { t } = useTranslation()
  usePageTitle(t('about.title'))

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold text-heading sm:text-4xl">{t('about.title')}</h1>
        <p className="mt-3 text-muted">{t('about.subtitle')}</p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="surface-card rounded-2xl border p-6">
          <h2 className="text-lg font-semibold text-heading">{t('about.mission.title')}</h2>
          <p className="mt-2 text-sm text-muted">{t('about.mission.body')}</p>
        </div>
        <div className="surface-card rounded-2xl border p-6">
          <h2 className="text-lg font-semibold text-heading">{t('about.vision.title')}</h2>
          <p className="mt-2 text-sm text-muted">{t('about.vision.body')}</p>
        </div>
      </div>

      <h2 className="mt-14 text-center text-2xl font-bold text-heading">{t('about.valuesTitle')}</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {VALUES.map((v) => (
          <div key={v.key} className="surface-card rounded-2xl border p-6 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
              <IconBase name={v.icon} size={24} />
            </span>
            <h3 className="mt-4 text-base font-semibold text-heading">{t(`about.values.${v.key}.title`)}</h3>
            <p className="mt-2 text-sm text-muted">{t(`about.values.${v.key}.desc`)}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
