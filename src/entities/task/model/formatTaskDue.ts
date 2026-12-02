import { differenceInCalendarDays, parse } from 'date-fns'
import { capitalize } from '@/shared/lib/capitalize'
import type { Task } from './task'

export function formatTaskDue(
  task: Pick<Task, 'due_date' | 'due_time'>,
  language: string,
  now: Date,
) {
  const dueDate = parse(task.due_date, 'yyyy-MM-dd', now)
  const daysLeft = differenceInCalendarDays(dueDate, now)

  const day =
    Math.abs(daysLeft) <= 1
      ? capitalize(
          new Intl.RelativeTimeFormat(language, { numeric: 'auto' }).format(
            daysLeft,
            'day',
          ),
          language,
        )
      : new Intl.DateTimeFormat(language, {
          day: 'numeric',
          month: 'short',
        }).format(dueDate)

  if (!task.due_time) return day

  const time = new Intl.DateTimeFormat(language, {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(`${task.due_date}T${task.due_time}`))

  return `${day}, ${time}`
}
