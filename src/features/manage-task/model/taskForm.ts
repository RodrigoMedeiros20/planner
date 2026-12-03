import { z } from 'zod'
import {
  taskRecurrences,
  taskStatuses,
  type Task,
  type TaskInput,
  type TaskStatus,
} from '@/entities/task'

export const taskFormErrors = [
  'titleRequired',
  'boardRequired',
  'dueDateRequired',
  'startAfterDue',
  'weekdaysRequired',
] as const

export type TaskFormError = (typeof taskFormErrors)[number]

export const taskFormSchema = z
  .object({
    title: z.string().trim().min(1, 'titleRequired').max(120),
    boardId: z.string().min(1, 'boardRequired'),
    startDate: z.string(),
    dueDate: z.string().min(1, 'dueDateRequired'),
    dueTime: z.string(),
    dueSoonHours: z.string(),
    recurrence: z.enum(taskRecurrences),
    recurrenceDays: z.array(z.number().int().min(0).max(6)),
    status: z.enum(taskStatuses),
    notes: z.string().max(1000),
  })
  .refine((values) => !values.startDate || values.startDate <= values.dueDate, {
    path: ['startDate'],
    message: 'startAfterDue',
  })
  .refine(
    (values) =>
      values.recurrence !== 'weekdays' || values.recurrenceDays.length > 0,
    { path: ['recurrenceDays'], message: 'weekdaysRequired' },
  )

export type TaskFormValues = z.infer<typeof taskFormSchema>

export function getDefaultTaskFormValues(
  task: Task | undefined,
  boardId: string,
  status: TaskStatus = 'todo',
): TaskFormValues {
  if (!task) {
    return {
      title: '',
      boardId,
      startDate: '',
      dueDate: '',
      dueTime: '',
      dueSoonHours: 'default',
      recurrence: 'none',
      recurrenceDays: [],
      status,
      notes: '',
    }
  }

  return {
    title: task.title,
    boardId: task.board_id,
    startDate: task.start_date ?? '',
    dueDate: task.due_date,
    dueTime: task.due_time?.slice(0, 5) ?? '',
    dueSoonHours: task.due_soon_hours ? String(task.due_soon_hours) : 'default',
    recurrence: task.recurrence,
    recurrenceDays: task.recurrence_days ?? [],
    status: task.status,
    notes: task.notes ?? '',
  }
}

export function toTaskInput(values: TaskFormValues): TaskInput {
  return {
    title: values.title,
    board_id: values.boardId,
    start_date: values.startDate || null,
    due_date: values.dueDate,
    due_time: values.dueTime || null,
    due_soon_hours:
      values.dueSoonHours === 'default' ? null : Number(values.dueSoonHours),
    recurrence: values.recurrence,
    recurrence_days:
      values.recurrence === 'weekdays'
        ? [...values.recurrenceDays].sort()
        : null,
    status: values.status,
    notes: values.notes.trim() || null,
  }
}
