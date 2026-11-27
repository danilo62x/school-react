import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useSchoolStore } from '@/stores/school'
import { useUiStore } from '@/stores/ui'
import { classGrades, reportCard, studentOverall, studentsInClass } from '@/data/query'
import type { Bimester } from '@/data/types'
import PageHeader from '@/components/app/PageHeader'
import Tabs from '@/components/ui/Tabs'
import { selectCls } from '@/components/school/FilterBar'
import GradeTable from '@/components/school/GradeTable'
import ReportCard from '@/components/school/ReportCard'
import EmptyState from '@/components/ui/EmptyState'

const BIMESTERS: Bimester[] = [1, 2, 3, 4]

export default function GradesPage() {
  const { t } = useTranslation()
  usePageTitle(t('grades.title'))
  const classes = useSchoolStore((s) => s.classes)
  const subjects = useSchoolStore((s) => s.subjects)
  const students = useSchoolStore((s) => s.students)
  const grades = useSchoolStore((s) => s.grades)
  const setGrade = useSchoolStore((s) => s.setGrade)
  const notify = useUiStore((s) => s.notifySuccess)
  const [tab, setTab] = useState(0)

  const [classId, setClassId] = useState(classes[0]?.id ?? 0)
  const cls = classes.find((c) => c.id === classId)
  const availableSubjects = useMemo(
    () => subjects.filter((s) => cls?.subjectIds.includes(s.id)),
    [subjects, cls]
  )
  const [subjectId, setSubjectId] = useState(availableSubjects[0]?.id ?? subjects[0]?.id ?? 0)
  const [bimester, setBimester] = useState<Bimester>(1)

  // keep subject valid when class changes
  const effectiveSubjectId = cls?.subjectIds.includes(subjectId) ? subjectId : cls?.subjectIds[0] ?? subjectId

  const rows = useMemo(
    () => (cls ? classGrades(grades, students, classId, effectiveSubjectId, bimester) : []),
    [grades, students, classId, effectiveSubjectId, bimester, cls]
  )

  // Boletim
  const classStudents = useMemo(() => studentsInClass(students, classId), [students, classId])
  const [studentId, setStudentId] = useState(classStudents[0]?.id ?? 0)
  const boletimStudent = students.find((s) => s.id === studentId) ?? classStudents[0]

  const launch = (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <select value={classId} onChange={(e) => setClassId(Number(e.target.value))} className={selectCls}>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <select value={effectiveSubjectId} onChange={(e) => setSubjectId(Number(e.target.value))} className={selectCls}>
          {availableSubjects.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
        <select value={bimester} onChange={(e) => setBimester(Number(e.target.value) as Bimester)} className={selectCls}>
          {BIMESTERS.map((b) => (
            <option key={b} value={b}>{t('grades.bimester', { n: b })}</option>
          ))}
        </select>
      </div>
      <GradeTable
        rows={rows}
        onChange={(sid, score) => {
          setGrade(sid, effectiveSubjectId, bimester, score)
          notify(t('grades.saved'))
        }}
      />
    </div>
  )

  const boletim = (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <select
          value={classId}
          onChange={(e) => {
            const id = Number(e.target.value)
            setClassId(id)
            setStudentId(studentsInClass(students, id)[0]?.id ?? 0)
          }}
          className={selectCls}
        >
          {classes.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <select value={studentId} onChange={(e) => setStudentId(Number(e.target.value))} className={selectCls}>
          {classStudents.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </div>
      {cls && boletimStudent ? (
        <ReportCard
          rows={reportCard(grades, boletimStudent, cls, subjects)}
          overall={studentOverall(grades, boletimStudent.id)}
        />
      ) : (
        <EmptyState icon="book" title={t('grades.empty')} />
      )}
    </div>
  )

  return (
    <>
      <PageHeader title={t('grades.title')} subtitle={t('grades.subtitle')} />
      <div className="surface-card rounded-2xl border p-6">
        <Tabs
          value={tab}
          onChange={setTab}
          tabs={[
            { label: t('grades.tabs.launch'), icon: 'clipboard-list', content: launch },
            { label: t('grades.tabs.report'), icon: 'book', content: boletim },
          ]}
        />
      </div>
    </>
  )
}
