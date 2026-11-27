import { useState } from 'react'
import { Formik, Form } from 'formik'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import PageHeader from '@/components/app/PageHeader'
import Tabs from '@/components/ui/Tabs'
import Avatar from '@/components/ui/Avatar'
import SwitchToggle from '@/components/ui/SwitchToggle'
import { TextField, SelectField } from '@/components/ui/FormikField'

export default function SettingsPage() {
  const { t } = useTranslation()
  usePageTitle(t('settings.title'))
  const user = useAuthStore((s) => s.user)
  const updateProfile = useAuthStore((s) => s.updateProfile)
  const notify = useUiStore((s) => s.notifySuccess)
  const [tab, setTab] = useState(0)

  const [notif, setNotif] = useState({ email: true, sms: false, payments: true, grades: true })

  const profile = (
    <Formik
      initialValues={{ name: user?.name ?? '', email: user?.email ?? '', role: user?.role ?? '', school: user?.school ?? '' }}
      enableReinitialize
      onSubmit={(values, { setSubmitting }) => {
        updateProfile(values)
        notify(t('settings.profile.saved'))
        setSubmitting(false)
      }}
    >
      <Form className="max-w-xl space-y-4">
        <div className="flex items-center gap-4">
          <Avatar name={user?.name} size="lg" />
          <button type="button" className="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800">
            {t('settings.profile.changePhoto')}
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField name="name" label={t('settings.profile.name')} />
          <TextField name="email" label={t('settings.profile.email')} type="email" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField name="role" label={t('settings.profile.role')} />
          <TextField name="school" label={t('settings.profile.school')} />
        </div>
        <button type="submit" className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
          {t('settings.profile.save')}
        </button>
      </Form>
    </Formik>
  )

  const school = (
    <Formik
      initialValues={{ name: 'Colégio Horizonte', cnpj: '12.345.678/0001-90', phone: '+55 11 4000-1234', address: 'Av. Paulista, 1000 — São Paulo, SP' }}
      onSubmit={(_v, { setSubmitting }) => {
        notify(t('settings.school.saved'))
        setSubmitting(false)
      }}
    >
      <Form className="max-w-xl space-y-4">
        <TextField name="name" label={t('settings.school.name')} />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField name="cnpj" label={t('settings.school.cnpj')} />
          <TextField name="phone" label={t('settings.school.phone')} />
        </div>
        <TextField name="address" label={t('settings.school.address')} />
        <button type="submit" className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
          {t('common.save')}
        </button>
      </Form>
    </Formik>
  )

  const year = (
    <Formik
      initialValues={{ year: '2026', start: '2026-02-03', end: '2026-12-15', system: 'bimester', passing: '6' }}
      onSubmit={(_v, { setSubmitting }) => {
        notify(t('settings.year.saved'))
        setSubmitting(false)
      }}
    >
      <Form className="max-w-xl space-y-4">
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField name="year" label={t('settings.year.year')} />
          <TextField name="start" label={t('settings.year.start')} type="date" />
          <TextField name="end" label={t('settings.year.end')} type="date" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField name="system" label={t('settings.year.system')}>
            <option value="bimester">{t('settings.year.bimester')}</option>
            <option value="trimester">{t('settings.year.trimester')}</option>
            <option value="semester">{t('settings.year.semester')}</option>
          </SelectField>
          <TextField name="passing" label={t('settings.year.passing')} type="number" />
        </div>
        <button type="submit" className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
          {t('common.save')}
        </button>
      </Form>
    </Formik>
  )

  const Row = ({ k, val, onChange }: { k: string; val: boolean; onChange: (v: boolean) => void }) => (
    <div className="flex items-center justify-between border-b border-themed py-4 last:border-0">
      <div>
        <p className="text-sm font-medium text-heading">{t(`settings.notifications.${k}`)}</p>
        <p className="text-xs text-muted">{t(`settings.notifications.${k}Desc`)}</p>
      </div>
      <SwitchToggle checked={val} onChange={onChange} />
    </div>
  )

  const notifications = (
    <div className="max-w-xl">
      <Row k="email" val={notif.email} onChange={(v) => setNotif({ ...notif, email: v })} />
      <Row k="sms" val={notif.sms} onChange={(v) => setNotif({ ...notif, sms: v })} />
      <Row k="payments" val={notif.payments} onChange={(v) => setNotif({ ...notif, payments: v })} />
      <Row k="grades" val={notif.grades} onChange={(v) => setNotif({ ...notif, grades: v })} />
      <button type="button" onClick={() => notify(t('settings.notifications.saved'))} className="mt-5 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
        {t('common.save')}
      </button>
    </div>
  )

  return (
    <>
      <PageHeader title={t('settings.title')} subtitle={t('settings.subtitle')} />
      <div className="surface-card rounded-2xl border p-6">
        <Tabs
          value={tab}
          onChange={setTab}
          tabs={[
            { label: t('settings.tabs.profile'), icon: 'user', content: profile },
            { label: t('settings.tabs.school'), icon: 'building', content: school },
            { label: t('settings.tabs.year'), icon: 'calendar', content: year },
            { label: t('settings.tabs.notifications'), icon: 'bell', content: notifications },
          ]}
        />
      </div>
    </>
  )
}
