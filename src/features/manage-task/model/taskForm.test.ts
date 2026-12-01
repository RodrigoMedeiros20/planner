import { describe, expect, it } from 'vitest'
import {
  getDefaultTaskFormValues,
  taskFormSchema,
  toTaskInput,
  type TaskFormValues,
} from './taskForm'

const validValues: TaskFormValues = {
  ...getDefaultTaskFormValues(undefined, 'board-1'),
  title: '  Postar vídeo 1  ',
  dueDate: '2026-12-03',
}

function errorsOf(values: TaskFormValues) {
  const result = taskFormSchema.safeParse(values)
  return result.success ? [] : result.error.issues.map((issue) => issue.message)
}

describe('taskFormSchema', () => {
  it('accepts a task with title, board and due date', () => {
    expect(errorsOf(validValues)).toEqual([])
  })

  it('requires a title that is not only spaces', () => {
    expect(errorsOf({ ...validValues, title: '   ' })).toEqual([
      'titleRequired',
    ])
  })

  it('does not allow a start date after the due date', () => {
    expect(errorsOf({ ...validValues, startDate: '2026-12-04' })).toEqual([
      'startAfterDue',
    ])
  })

  it('requires at least one day when repeating on chosen weekdays', () => {
    expect(errorsOf({ ...validValues, recurrence: 'weekdays' })).toEqual([
      'weekdaysRequired',
    ])
  })
})

describe('toTaskInput', () => {
  it('turns empty optional fields into null', () => {
    const values = taskFormSchema.parse(validValues)

    expect(toTaskInput(values)).toEqual({
      title: 'Postar vídeo 1',
      board_id: 'board-1',
      start_date: null,
      due_date: '2026-12-03',
      due_time: null,
      due_soon_hours: null,
      recurrence: 'none',
      recurrence_days: null,
      status: 'todo',
      notes: null,
    })
  })

  it('keeps the chosen weekdays only for weekday recurrence', () => {
    const values = taskFormSchema.parse({
      ...validValues,
      recurrence: 'weekdays',
      recurrenceDays: [5, 1, 3],
      dueSoonHours: '3',
    })

    expect(toTaskInput(values)).toMatchObject({
      recurrence: 'weekdays',
      recurrence_days: [1, 3, 5],
      due_soon_hours: 3,
    })
  })
})
