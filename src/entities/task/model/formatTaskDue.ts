import type { Task } from './task'

export function formatTaskDue(
  task: Pick<Task, 'due_date' | 'due_time'>,
  language: string,
) {
  const date = new Date(`${task.due_date}T${task.due_time ?? '00:00'}`)

  return new Intl.DateTimeFormat(language, {
    day: 'numeric',
    month: 'short',
    ...(task.due_time && { hour: '2-digit', minute: '2-digit' }),
  }).format(date)
}
