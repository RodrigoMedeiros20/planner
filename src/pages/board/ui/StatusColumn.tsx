import { useId, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import type { TaskStatus } from '@/entities/task'

const dotClasses: Record<TaskStatus, string> = {
  todo: 'bg-muted-foreground/60',
  doing: 'bg-primary',
  done: 'bg-ok',
}

type StatusColumnProps = {
  status: TaskStatus
  count: number
  action?: ReactNode
  children: ReactNode
}

export function StatusColumn({
  status,
  count,
  action,
  children,
}: StatusColumnProps) {
  const { t } = useTranslation()
  const headingId = useId()

  return (
    <section
      aria-labelledby={headingId}
      className="bg-secondary flex flex-col gap-3 rounded-[18px] p-3 transition-colors duration-300"
    >
      <div className="flex items-center justify-between gap-2 pl-2">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`${dotClasses[status]} size-2 rounded-full`}
          />
          <h2 id={headingId} className="text-sm font-bold">
            {t(`tasks.status.${status}`)}
          </h2>
          <span className="bg-background text-muted-foreground rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums">
            {count}
          </span>
        </div>
        {action}
      </div>

      {count > 0 ? (
        <ul className="flex flex-col gap-2.5">{children}</ul>
      ) : (
        <p className="border-border text-muted-foreground rounded-[14px] border border-dashed px-4 py-6 text-center text-sm">
          {t('board.columnEmpty')}
        </p>
      )}
    </section>
  )
}
