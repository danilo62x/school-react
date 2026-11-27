import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import IconBase from '@/components/ui/IconBase'
import type { Subject, Teacher } from '@/data/types'

interface Props {
  teacher: Teacher
  subjects: Subject[]
  onEdit?: () => void
}

export default function TeacherCard({ teacher, subjects, onEdit }: Props) {
  const names = teacher.subjectIds
    .map((id) => subjects.find((s) => s.id === id)?.name)
    .filter(Boolean) as string[]
  return (
    <div className="surface-card flex flex-col rounded-2xl border p-5">
      <div className="flex items-center gap-4">
        <Avatar src={teacher.photo} name={teacher.name} size="lg" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-heading">{teacher.name}</p>
          <p className="truncate text-xs text-muted">{teacher.email}</p>
        </div>
        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-600 dark:hover:bg-gray-800"
            aria-label="edit"
          >
            <IconBase name="edit" size={16} />
          </button>
        )}
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {names.map((n) => (
          <Badge key={n} color="brand" variant="soft">
            {n}
          </Badge>
        ))}
      </div>
    </div>
  )
}
