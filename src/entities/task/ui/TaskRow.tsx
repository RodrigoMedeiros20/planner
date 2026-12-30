import type { CSSProperties, ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { CalendarDays } from 'lucide-react'
import { formatTaskDue } from '../model/formatTaskDue'
import { getDeadlineStatus } from '../model/getDeadlineStatus'
import type { Task } from '../model/task'
import { DeadlineBadge } from './DeadlineBadge'
import { TaskStatusBadge } from './TaskStatusBadge'

type TaskRowProps = {
  task: Task
  now: Date
  defaultDueSoonHours?: number
  leading?: ReactNode
  context?: ReactNode
  actions?: ReactNode
  showStatus?: boolean
  style?: CSSProperties
}

export function TaskRow({
  task,
  now,
  defaultDueSoonHours,
  leading,
  context,
  actions,
  showStatus = true,
  style,
}: TaskRowProps) {
  const { i18n } = useTranslation()
  const isDone = task.status === 'done'

  return (
    <article
      style={style}
      className="bg-card border-border animate-rise flex items-center gap-1 rounded-[14px] border py-1.5 pr-2 pl-1.5 transition-colors duration-300"
    >
      {leading}
      <div className="flex min-w-0 flex-1 flex-col gap-1 py-1 pl-1">
        <h3
          className={`line-clamp-2 text-[15px] font-semibold break-words transition-[opacity,color] duration-300 ${isDone ? 'text-muted-foreground line-through opacity-70' : ''}`}
        >
          {task.title}
        </h3>
        <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          {context}
          <span className="flex items-center gap-1.5">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            {formatTaskDue(task, i18n.language, now)}
          </span>
          <DeadlineBadge
            status={getDeadlineStatus(task, now, defaultDueSoonHours)}
          />
          {showStatus && task.status === 'doing' && (
            <TaskStatusBadge status="doing" />
          )}
        </div>
      </div>
      {actions}
    </article>
  )
}
