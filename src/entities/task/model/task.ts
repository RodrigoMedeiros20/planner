import type { Tables } from '@/shared/api/supabase'

export const taskStatuses = ['todo', 'doing', 'done'] as const
export type TaskStatus = (typeof taskStatuses)[number]

export const taskRecurrences = [
  'none',
  'daily',
  'weekdays',
  'weekly',
  'monthly',
] as const
export type TaskRecurrence = (typeof taskRecurrences)[number]

export const dueSoonHourOptions = [1, 3, 24, 48, 168] as const

export type DueSoonHours = (typeof dueSoonHourOptions)[number]

export function isDueSoonHours(value: unknown): value is DueSoonHours {
  return dueSoonHourOptions.some((option) => option === value)
}

export type Task = Omit<Tables<'tasks'>, 'status' | 'recurrence'> & {
  status: TaskStatus
  recurrence: TaskRecurrence
}

export type TaskInput = Omit<
  Task,
  'id' | 'user_id' | 'created_at' | 'updated_at' | 'completed_at'
>

function isTaskStatus(value: string): value is TaskStatus {
  return taskStatuses.includes(value as TaskStatus)
}

function isTaskRecurrence(value: string): value is TaskRecurrence {
  return taskRecurrences.includes(value as TaskRecurrence)
}

export function toTask(row: Tables<'tasks'>): Task {
  return {
    ...row,
    status: isTaskStatus(row.status) ? row.status : 'todo',
    recurrence: isTaskRecurrence(row.recurrence) ? row.recurrence : 'none',
  }
}
