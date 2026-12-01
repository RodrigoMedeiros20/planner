import type { CSSProperties, ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { CalendarDays } from 'lucide-react'
import { formatTaskDue } from '../model/formatTaskDue'
import type { Task } from '../model/task'
import { TaskStatusBadge } from './TaskStatusBadge'
import { getDeadlineStatus } from '../model/getDeadlineStatus'
import { DeadlineBadge } from './DeadlineBadge'

type TaskRowProps = {
  task: Task
  now: Date
  actions?: ReactNode
  style?: CSSProperties
}

export function TaskRow({ task, now, actions, style }: TaskRowProps) {
  const { i18n } = useTranslation()
  const isDone = task.status === 'done'

  return (
    <article
      style={style}
      className="bg-card border-border animate-rise flex items-center gap-3 rounded-[14px] border py-2.5 pr-2 pl-4 transition-colors duration-300"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h2
          className={`truncate text-[15px] font-semibold transition-opacity duration-300 ${isDone ? 'line-through opacity-55' : ''}`}
        >
          {task.title}
        </h2>
        <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            {formatTaskDue(task, i18n.language)}
          </span>
          <DeadlineBadge status={getDeadlineStatus(task, now)} />
          <TaskStatusBadge status={task.status} />
        </div>
      </div>
      {actions}
    </article>
  )
}
