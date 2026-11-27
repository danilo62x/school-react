import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useSchoolStore } from '@/stores/school'
import PageHeader from '@/components/app/PageHeader'
import TeacherCard from '@/components/school/TeacherCard'
import TeacherModal from '@/components/school/TeacherModal'
import IconBase from '@/components/ui/IconBase'
import type { Teacher } from '@/data/types'

export default function TeachersPage() {
  const { t } = useTranslation()
  usePageTitle(t('teachers.title'))
  const teachers = useSchoolStore((s) => s.teachers)
  const subjects = useSchoolStore((s) => s.subjects)

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Teacher | null>(null)

  return (
    <>
      <PageHeader
        title={t('teachers.title')}
        subtitle={t('teachers.subtitle')}
        action={
          <button
            type="button"
            onClick={() => { setEditing(null); setModalOpen(true) }}
            className="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
          >
            <IconBase name="plus" size={16} /> {t('teachers.new')}
          </button>
        }
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {teachers.map((te) => (
          <TeacherCard
            key={te.id}
            teacher={te}
            subjects={subjects}
            onEdit={() => { setEditing(te); setModalOpen(true) }}
          />
        ))}
      </div>

      <TeacherModal open={modalOpen} onClose={() => setModalOpen(false)} teacher={editing} />
    </>
  )
}
