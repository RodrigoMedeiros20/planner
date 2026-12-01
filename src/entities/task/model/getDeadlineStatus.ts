import { differenceInCalendarDays, parse } from 'date-fns'
import type { Task } from './task'

export type DeadlineStatus = 'done' | 'overdue' | 'today' | 'soon' | 'onTrack'

export const DEFAULT_DUE_SOON_HOURS = 24

const HOUR_IN_MS = 60 * 60 * 1000

type DeadlineInput = Pick<
  Task,
  'status' | 'due_date' | 'due_time' | 'due_soon_hours'
>

export function getDeadlineStatus(
  task: DeadlineInput,
  now: Date,
  defaultDueSoonHours = DEFAULT_DUE_SOON_HOURS,
): DeadlineStatus {
  if (task.status === 'done') return 'done'

  const dueSoonHours = task.due_soon_hours ?? defaultDueSoonHours
  const dueDate = parse(task.due_date, 'yyyy-MM-dd', now)
  const daysLeft = differenceInCalendarDays(dueDate, now)

  if (!task.due_time) {
    if (daysLeft < 0) return 'overdue'
    if (daysLeft === 0) return 'today'
    return daysLeft * 24 <= dueSoonHours ? 'soon' : 'onTrack'
  }

  const dueAt = new Date(`${task.due_date}T${task.due_time}`)
  const hoursLeft = (dueAt.getTime() - now.getTime()) / HOUR_IN_MS

  if (hoursLeft < 0) return 'overdue'
  if (daysLeft === 0) return 'today'
  return hoursLeft <= dueSoonHours ? 'soon' : 'onTrack'
}
