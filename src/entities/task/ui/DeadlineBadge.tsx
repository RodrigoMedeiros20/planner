import { useTranslation } from 'react-i18next'
import type { DeadlineStatus } from '../model/getDeadlineStatus'

type HighlightedStatus = Extract<DeadlineStatus, 'overdue' | 'today' | 'soon'>

const deadlineClasses: Record<HighlightedStatus, string> = {
  overdue: 'bg-late-soft text-late',
  today: 'bg-today-soft text-today',
  soon: 'bg-soon-soft text-soon',
}

function isHighlighted(status: DeadlineStatus): status is HighlightedStatus {
  return status in deadlineClasses
}

type DeadlineBadgeProps = {
  status: DeadlineStatus
}

export function DeadlineBadge({ status }: DeadlineBadgeProps) {
  const { t } = useTranslation()

  if (!isHighlighted(status)) return null

  return (
    <span
      className={`${deadlineClasses[status]} animate-rise rounded-full px-2.5 py-1 text-xs font-semibold transition-colors duration-300`}
    >
      {t(`tasks.deadline.${status}`)}
    </span>
  )
}
