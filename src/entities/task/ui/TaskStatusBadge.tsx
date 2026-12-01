import { useTranslation } from 'react-i18next'
import type { TaskStatus } from '../model/task'

const statusClasses: Record<TaskStatus, string> = {
  todo: 'bg-muted text-muted-foreground',
  doing: 'bg-accent text-accent-foreground',
  done: 'bg-ok-soft text-ok',
}

type TaskStatusBadgeProps = {
  status: TaskStatus
}

export function TaskStatusBadge({ status }: TaskStatusBadgeProps) {
  const { t } = useTranslation()

  return (
    <span
      className={`${statusClasses[status]} rounded-full px-2.5 py-1 text-xs font-semibold transition-colors duration-300`}
    >
      {t(`tasks.status.${status}`)}
    </span>
  )
}
