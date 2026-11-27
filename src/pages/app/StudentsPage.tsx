import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useSchoolStore } from '@/stores/school'
import { useUiStore } from '@/stores/ui'
import { filterStudents } from '@/data/query'
import type { Student, StudentStatus } from '@/data/types'
import PageHeader from '@/components/app/PageHeader'
import FilterBar, { selectCls } from '@/components/school/FilterBar'
import StudentTable from '@/components/school/StudentTable'
import StudentDrawer from '@/components/school/StudentDrawer'
import StudentModal from '@/components/school/StudentModal'
import IconBase from '@/components/ui/IconBase'

const STATUSES: StudentStatus[] = ['active', 'overdue', 'transferred']

export default function StudentsPage() {
  const { t } = useTranslation()
  usePageTitle(t('students.title'))
  const students = useSchoolStore((s) => s.students)
  const classes = useSchoolStore((s) => s.classes)
  const removeStudent = useSchoolStore((s) => s.removeStudent)
  const filters = useSchoolStore((s) => s.filters)
  const setFilters = useSchoolStore((s) => s.setFilters)
  const resetFilters = useSchoolStore((s) => s.resetFilters)
  const notify = useUiStore((s) => s.notifySuccess)

  const [drawerStudent, setDrawerStudent] = useState<Student | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Student | null>(null)

  const rows = useMemo(
    () => filterStudents(students, { query: filters.query, classId: filters.classId, status: filters.status }),
    [students, filters]
  )

  return (
    <>
      <PageHeader
        title={t('students.title')}
        subtitle={t('students.subtitle')}
        action={
          <button
            type="button"
            onClick={() => { setEditing(null); setModalOpen(true) }}
            className="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
          >
            <IconBase name="plus" size={16} /> {t('students.new')}
          </button>
        }
      />

      <FilterBar onReset={resetFilters} resetLabel={t('common.clearFilters')}>
        <div className="relative">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <IconBase name="search" size={16} />
          </span>
          <input
            value={filters.query}
            onChange={(e) => setFilters({ query: e.target.value })}
            placeholder={t('students.searchPlaceholder')}
            className={`${selectCls} w-64 pl-9`}
          />
        </div>
        <select value={filters.classId} onChange={(e) => setFilters({ classId: e.target.value ? Number(e.target.value) : '' })} className={selectCls}>
          <option value="">{t('students.filters.allClasses')}</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <select value={filters.status} onChange={(e) => setFilters({ status: e.target.value })} className={selectCls}>
          <option value="">{t('students.filters.allStatuses')}</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{t(`students.statuses.${s}`)}</option>
          ))}
        </select>
      </FilterBar>

      <StudentTable
        students={rows}
        classes={classes}
        onOpen={setDrawerStudent}
        onEdit={(s) => { setEditing(s); setModalOpen(true) }}
        onRemove={(s) => { removeStudent(s.id); notify(t('students.removed')) }}
      />

      <StudentDrawer student={drawerStudent} onClose={() => setDrawerStudent(null)} />
      <StudentModal open={modalOpen} onClose={() => setModalOpen(false)} student={editing} />
    </>
  )
}
