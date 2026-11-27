import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import { useTranslation } from 'react-i18next'
import { useSchoolStore } from '@/stores/school'
import { useUiStore } from '@/stores/ui'
import ModalBase from '@/components/ui/ModalBase'
import { TextField, SelectField } from '@/components/ui/FormikField'
import type { SchoolClass, Shift } from '@/data/types'

interface Props {
  open: boolean
  onClose: () => void
  cls?: SchoolClass | null
}

const SHIFTS: Shift[] = ['morning', 'afternoon', 'evening']

export default function ClassModal({ open, onClose, cls }: Props) {
  const { t } = useTranslation()
  const teachers = useSchoolStore((s) => s.teachers)
  const subjects = useSchoolStore((s) => s.subjects)
  const addClass = useSchoolStore((s) => s.addClass)
  const updateClass = useSchoolStore((s) => s.updateClass)
  const notify = useUiStore((s) => s.notifySuccess)
  const editing = Boolean(cls)

  const schema = Yup.object({
    name: Yup.string().required(t('classes.errors.name')),
    grade: Yup.string().required(t('classes.errors.grade')),
  })

  return (
    <ModalBase open={open} onClose={onClose} title={editing ? t('classes.editTitle') : t('classes.newTitle')} size="lg">
      <Formik
        enableReinitialize
        initialValues={{
          name: cls?.name ?? '',
          grade: cls?.grade ?? '',
          shift: cls?.shift ?? 'morning',
          room: cls?.room ?? '',
          teacherId: cls ? String(cls.teacherId) : String(teachers[0]?.id ?? ''),
        }}
        validationSchema={schema}
        onSubmit={(values, { setSubmitting }) => {
          const payload = {
            name: values.name,
            grade: values.grade,
            shift: values.shift as Shift,
            room: values.room,
            teacherId: Number(values.teacherId),
            subjectIds: cls?.subjectIds ?? subjects.slice(0, 6).map((s) => s.id),
          }
          if (editing && cls) {
            updateClass(cls.id, payload)
            notify(t('classes.updated'))
          } else {
            addClass(payload)
            notify(t('classes.created'))
          }
          setSubmitting(false)
          onClose()
        }}
      >
        <Form className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField name="name" label={t('classes.fields.name')} placeholder="5º Ano A" />
            <TextField name="grade" label={t('classes.fields.grade')} placeholder="5º Ano" />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <SelectField name="shift" label={t('classes.fields.shift')}>
              {SHIFTS.map((sh) => (
                <option key={sh} value={sh}>{t(`classes.shifts.${sh}`)}</option>
              ))}
            </SelectField>
            <TextField name="room" label={t('classes.fields.room')} placeholder="Sala 12" />
            <SelectField name="teacherId" label={t('classes.fields.teacher')}>
              {teachers.map((te) => (
                <option key={te.id} value={te.id}>{te.name}</option>
              ))}
            </SelectField>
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
