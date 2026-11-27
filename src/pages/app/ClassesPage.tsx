import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useSchoolStore } from '@/stores/school'
import { studentsInClass, teacherName, subjectName } from '@/data/query'
import PageHeader from '@/components/app/PageHeader'
import ClassCard from '@/components/school/ClassCard'
import ClassModal from '@/components/school/ClassModal'
import StudentCard from '@/components/school/StudentCard'
import ModalBase from '@/components/ui/ModalBase'
import Badge from '@/components/ui/Badge'
import IconBase from '@/components/ui/IconBase'
import type { SchoolClass } from '@/data/types'

export default function ClassesPage() {
  const { t } = useTranslation()
  usePageTitle(t('classes.title'))
  const classes = useSchoolStore((s) => s.classes)
  const teachers = useSchoolStore((s) => s.teachers)
  const subjects = useSchoolStore((s) => s.subjects)
  const students = useSchoolStore((s) => s.students)

  const [modalOpen, setModalOpen] = useState(false)
  const [detail, setDetail] = useState<SchoolClass | null>(null)

  return (
    <>
      <PageHeader
        title={t('classes.title')}
        subtitle={t('classes.subtitle')}
        action={
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
          >
            <IconBase name="plus" size={16} /> {t('classes.new')}
          </button>
        }
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {classes.map((c) => (
          <ClassCard
            key={c.id}
            cls={c}
            teacherName={teacherName(teachers, c.teacherId)}
            studentCount={studentsInClass(students, c.id).length}
            onClick={() => setDetail(c)}
          />
        ))}
      </div>

      <ClassModal open={modalOpen} onClose={() => setModalOpen(false)} />

      <ModalBase open={detail !== null} onClose={() => setDetail(null)} title={detail?.name} subtitle={detail?.grade} size="lg">
        {detail && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Info label={t('classes.fields.shift')} value={t(`classes.shifts.${detail.shift}`)} />
              <Info label={t('classes.fields.room')} value={detail.room} />
              <Info label={t('classes.fields.teacher')} value={teacherName(teachers, detail.teacherId)} />
              <Info label={t('classes.students')} value={String(studentsInClass(students, detail.id).length)} />
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-heading">{t('classes.grid')}</p>
              <div className="flex flex-wrap gap-1.5">
                {detail.subjectIds.map((id) => (
                  <Badge key={id} color="brand">{subjectName(subjects, id)}</Badge>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-heading">{t('classes.studentsList')}</p>
              <div className="grid max-h-72 gap-2 overflow-y-auto sm:grid-cols-2">
                {studentsInClass(students, detail.id).map((s) => (
                  <StudentCard key={s.id} student={s} />
                ))}
              </div>
            </div>
          </div>
        )}
      </ModalBase>
    </>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-themed p-3">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-0.5 text-sm font-semibold text-heading">{value}</p>
    </div>
  )
}
