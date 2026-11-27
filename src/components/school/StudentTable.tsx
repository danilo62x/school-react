import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import type { ColumnDef } from '@tanstack/react-table'
import DataTable from '@/components/ui/DataTable'
import Avatar from '@/components/ui/Avatar'
import IconBase from '@/components/ui/IconBase'
import { StudentStatusPill } from './StatusPill'
import { className as classNameOf } from '@/data/query'
import type { SchoolClass, Student } from '@/data/types'

interface Props {
  students: Student[]
  classes: SchoolClass[]
  onOpen: (s: Student) => void
  onEdit: (s: Student) => void
  onRemove: (s: Student) => void
}

/** Students DataTable (TanStack) — name+photo, registration, class, guardian, status, actions. */
export default function StudentTable({ students, classes, onOpen, onEdit, onRemove }: Props) {
  const { t } = useTranslation()

  const columns = useMemo<ColumnDef<Student, any>[]>(
    () => [
      {
        accessorKey: 'name',
        header: t('students.columns.name'),
        cell: ({ row }) => {
          const s = row.original
          return (
            <button type="button" onClick={() => onOpen(s)} className="flex items-center gap-3 text-left">
              <Avatar src={s.photo} name={s.name} size="sm" />
              <div>
                <p className="font-medium text-heading hover:text-brand-600">{s.name}</p>
                <p className="text-xs text-muted">{s.registration}</p>
              </div>
            </button>
          )
        },
      },
      {
        accessorKey: 'classId',
        header: t('students.columns.class'),
        cell: ({ row }) => <span className="text-muted">{classNameOf(classes, row.original.classId)}</span>,
      },
      {
        id: 'guardian',
        header: t('students.columns.guardian'),
        accessorFn: (s) => s.guardian.name,
        cell: ({ row }) => <span className="text-muted">{row.original.guardian.name}</span>,
      },
      {
        accessorKey: 'status',
        header: t('students.columns.status'),
        cell: ({ row }) => <StudentStatusPill status={row.original.status} />,
      },
      {
        id: 'actions',
        header: '',
        cell: ({ row }) => (
          <div className="flex justify-end gap-1">
            <button
              type="button"
              onClick={() => onEdit(row.original)}
              className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-600 dark:hover:bg-gray-800"
              aria-label={t('common.edit')}
            >
              <IconBase name="edit" size={16} />
            </button>
            <button
              type="button"
              onClick={() => onRemove(row.original)}
              className="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/10"
              aria-label={t('common.delete')}
            >
              <IconBase name="trash" size={16} />
            </button>
          </div>
        ),
      },
    ],
    [t, classes, onOpen, onEdit, onRemove]
  )

  return <DataTable columns={columns} data={students} pageSize={8} />
}
