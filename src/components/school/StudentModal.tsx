import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import { useTranslation } from 'react-i18next'
import { useSchoolStore } from '@/stores/school'
import { useUiStore } from '@/stores/ui'
import ModalBase from '@/components/ui/ModalBase'
import { TextField, SelectField } from '@/components/ui/FormikField'
import type { Student, StudentStatus } from '@/data/types'

interface Props {
  open: boolean
  onClose: () => void
  student?: Student | null
}

const STATUSES: StudentStatus[] = ['active', 'overdue', 'transferred']
const RELATIONS = ['mother', 'father', 'guardian']

export default function StudentModal({ open, onClose, student }: Props) {
  const { t } = useTranslation()
  const classes = useSchoolStore((s) => s.classes)
  const addStudent = useSchoolStore((s) => s.addStudent)
  const updateStudent = useSchoolStore((s) => s.updateStudent)
  const notify = useUiStore((s) => s.notifySuccess)
  const editing = Boolean(student)

  const schema = Yup.object({
    name: Yup.string().required(t('students.errors.name')),
    registration: Yup.string().required(t('students.errors.registration')),
    classId: Yup.string().required(t('students.errors.class')),
    guardianName: Yup.string().required(t('students.errors.guardian')),
  })

  return (
    <ModalBase open={open} onClose={onClose} title={editing ? t('students.editTitle') : t('students.newTitle')} size="lg">
      <Formik
        enableReinitialize
        initialValues={{
          name: student?.name ?? '',
          registration: student?.registration ?? '',
          classId: student ? String(student.classId) : String(classes[0]?.id ?? ''),
          status: student?.status ?? 'active',
          birthDate: student?.birthDate ?? '',
          phone: student?.phone ?? '',
          email: student?.email ?? '',
          guardianName: student?.guardian.name ?? '',
          guardianRelation: student?.guardian.relation ?? 'mother',
          guardianPhone: student?.guardian.phone ?? '',
          guardianEmail: student?.guardian.email ?? '',
        }}
        validationSchema={schema}
        onSubmit={(values, { setSubmitting }) => {
          const payload = {
            name: values.name,
            registration: values.registration,
            classId: Number(values.classId),
            status: values.status as StudentStatus,
            birthDate: values.birthDate || '2012-01-01',
            enrolledAt: student?.enrolledAt ?? new Date().toISOString().slice(0, 10),
            phone: values.phone,
            email: values.email,
            guardian: {
              name: values.guardianName,
              relation: values.guardianRelation,
              phone: values.guardianPhone,
              email: values.guardianEmail,
            },
          }
          if (editing && student) {
            updateStudent(student.id, payload)
            notify(t('students.updated'))
          } else {
            addStudent(payload)
            notify(t('students.created'))
          }
          setSubmitting(false)
          onClose()
        }}
      >
        <Form className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField name="name" label={t('students.fields.name')} placeholder="Ana Souza" />
            <TextField name="registration" label={t('students.fields.registration')} placeholder="2024-0142" />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <SelectField name="classId" label={t('students.fields.class')}>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </SelectField>
            <SelectField name="status" label={t('students.fields.status')}>
              {STATUSES.map((s) => (
                <option key={s} value={s}>{t(`students.statuses.${s}`)}</option>
              ))}
            </SelectField>
            <TextField name="birthDate" label={t('students.fields.birthDate')} type="date" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField name="phone" label={t('students.fields.phone')} placeholder="+55 11 90000-0000" />
            <TextField name="email" label={t('students.fields.email')} type="email" placeholder="aluno@escola.com" />
          </div>

          <p className="pt-2 text-sm font-semibold text-heading">{t('students.tabs.guardian')}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField name="guardianName" label={t('students.guardian.name')} placeholder="Maria Souza" />
            <SelectField name="guardianRelation" label={t('students.guardian.relation')}>
              {RELATIONS.map((r) => (
                <option key={r} value={r}>{t(`students.relations.${r}`)}</option>
              ))}
            </SelectField>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField name="guardianPhone" label={t('students.guardian.phone')} placeholder="+55 11 90000-0000" />
            <TextField name="guardianEmail" label={t('students.guardian.email')} type="email" placeholder="resp@email.com" />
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
      </Formik>
    </ModalBase>
  )
}
