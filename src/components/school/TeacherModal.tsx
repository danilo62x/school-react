import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import { useTranslation } from 'react-i18next'
import { useSchoolStore } from '@/stores/school'
import { useUiStore } from '@/stores/ui'
import ModalBase from '@/components/ui/ModalBase'
import { TextField } from '@/components/ui/FormikField'
import type { Teacher } from '@/data/types'

interface Props {
  open: boolean
  onClose: () => void
  teacher?: Teacher | null
}

export default function TeacherModal({ open, onClose, teacher }: Props) {
  const { t } = useTranslation()
  const subjects = useSchoolStore((s) => s.subjects)
  const addTeacher = useSchoolStore((s) => s.addTeacher)
  const updateTeacher = useSchoolStore((s) => s.updateTeacher)
  const notify = useUiStore((s) => s.notifySuccess)
  const editing = Boolean(teacher)

  const schema = Yup.object({
    name: Yup.string().required(t('teachers.errors.name')),
    email: Yup.string().email(t('teachers.errors.email')).required(t('teachers.errors.email')),
  })

  return (
    <ModalBase open={open} onClose={onClose} title={editing ? t('teachers.editTitle') : t('teachers.newTitle')} size="lg">
      <Formik
        enableReinitialize
        initialValues={{
          name: teacher?.name ?? '',
          email: teacher?.email ?? '',
          phone: teacher?.phone ?? '',
          subjectIds: teacher?.subjectIds ?? [],
        }}
        validationSchema={schema}
        onSubmit={(values, { setSubmitting }) => {
          const payload = {
            name: values.name,
            email: values.email,
            phone: values.phone,
            subjectIds: values.subjectIds.map(Number),
            hiredAt: teacher?.hiredAt ?? new Date().toISOString().slice(0, 10),
          }
          if (editing && teacher) {
            updateTeacher(teacher.id, payload)
            notify(t('teachers.updated'))
          } else {
            addTeacher(payload)
            notify(t('teachers.created'))
          }
          setSubmitting(false)
          onClose()
        }}
      >
        {({ values, setFieldValue }) => (
          <Form className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField name="name" label={t('teachers.fields.name')} placeholder="Helena Costa" />
              <TextField name="email" label={t('teachers.fields.email')} type="email" placeholder="prof@escola.com" />
            </div>
            <TextField name="phone" label={t('teachers.fields.phone')} placeholder="+55 11 90000-0000" />
            <div>
              <p className="mb-2 text-sm font-medium text-heading">{t('teachers.fields.subjects')}</p>
              <div className="flex flex-wrap gap-2">
                {subjects.map((s) => {
                  const checked = values.subjectIds.map(Number).includes(s.id)
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        const ids = values.subjectIds.map(Number)
                        setFieldValue('subjectIds', checked ? ids.filter((id) => id !== s.id) : [...ids, s.id])
                      }}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        checked ? 'border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-500/15' : 'border-themed text-muted hover:text-heading'
                      }`}
                    >
                      {s.name}
                    </button>
                  )
                })}
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={onClose} className="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800">
                {t('common.cancel')}
              </button>
              <button type="submit" className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600">
                {t('common.save')}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </ModalBase>
  )
}
