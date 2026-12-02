import { differenceInCalendarDays, isSameDay, parse } from 'date-fns'
import { getDeadlineStatus, type Task } from '@/entities/task'

export const UPCOMING_DAYS = 7

export type HomeSummary = {
  overdue: number
  today: number
  soon: number
  doneToday: number
}

export function groupHomeTasks(
  tasks: Task[],
  now: Date,
  defaultDueSoonHours?: number,
) {
  const overdue: Task[] = []
  const today: Task[] = []
  const upcoming: Task[] = []
  const summary: HomeSummary = { overdue: 0, today: 0, soon: 0, doneToday: 0 }

  for (const task of tasks) {
    const status = getDeadlineStatus(task, now, defaultDueSoonHours)
    const daysLeft = differenceInCalendarDays(
      parse(task.due_date, 'yyyy-MM-dd', now),
      now,
    )

    if (status === 'soon') summary.soon++
    if (task.completed_at && isSameDay(new Date(task.completed_at), now)) {
      summary.doneToday++
    }

    if (status === 'overdue') {
      overdue.push(task)
    } else if (daysLeft === 0) {
      today.push(task)
      if (status !== 'done') summary.today++
    } else if (daysLeft > 0 && daysLeft <= UPCOMING_DAYS) {
      upcoming.push(task)
    }
  }

  summary.overdue = overdue.length

  return { overdue, today, upcoming, summary }
}
