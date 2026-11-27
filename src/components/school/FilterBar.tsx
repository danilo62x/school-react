import type { ReactNode } from 'react'
import IconBase from '@/components/ui/IconBase'

interface Props {
  children: ReactNode
  onReset?: () => void
  resetLabel?: string
}

/** Horizontal bar that lays out filter controls with an optional reset button. */
export default function FilterBar({ children, onReset, resetLabel }: Props) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      {children}
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="ml-auto flex h-10 items-center gap-1.5 rounded-lg border border-themed px-3 text-sm font-medium text-muted transition hover:text-heading"
        >
          <IconBase name="refresh-cw" size={15} /> {resetLabel}
        </button>
      )}
    </div>
  )
}

export const selectCls =
  'h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card'
