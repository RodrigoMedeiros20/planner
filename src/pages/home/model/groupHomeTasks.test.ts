import { describe, expect, it } from 'vitest'
import type { Task } from '@/entities/task'
import { groupHomeTasks } from './groupHomeTasks'

// Tuesday, December 1st 2026, 10:00
const now = new Date(2026, 11, 1, 10, 0)

function task(id: string, overrides: Partial<Task> = {}): Task {
  return {
    id,
    user_id: 'user-1',
    board_id: 'b1',
    title: id,
    notes: null,
    status: 'todo',
    start_date: null,
    due_date: '2026-12-01',
    due_time: null,
    due_soon_hours: null,
    recurrence: 'none',
    recurrence_days: null,
    completed_at: null,
    created_at: '2026-11-01T00:00:00Z',
    updated_at: '2026-11-01T00:00:00Z',
    ...overrides,
  }
}

const ids = (tasks: Task[]) => tasks.map((item) => item.id)

describe('groupHomeTasks', () => {
  it('puts each task in the right section', () => {
    const { overdue, today, upcoming } = groupHomeTasks(
      [
        task('late', { due_date: '2026-11-30' }),
        task('late-today', { due_time: '09:00:00' }),
        task('today'),
        task('tomorrow', { due_date: '2026-12-02' }),
        task('next-week', { due_date: '2026-12-08' }),
        task('far', { due_date: '2026-12-20' }),
      ],
      now,
    )

    expect(ids(overdue)).toEqual(['late', 'late-today'])
    expect(ids(today)).toEqual(['today'])
    expect(ids(upcoming)).toEqual(['tomorrow', 'next-week'])
  })

  it('keeps tasks finished today in their section but leaves old ones out', () => {
    const { overdue, today } = groupHomeTasks(
      [
        task('done-today', { status: 'done' }),
        task('done-late', { status: 'done', due_date: '2026-11-30' }),
      ],
      now,
    )

    expect(ids(today)).toEqual(['done-today'])
    expect(overdue).toEqual([])
  })

  it('counts what still needs attention', () => {
    const { summary } = groupHomeTasks(
      [
        task('late', { due_date: '2026-11-30' }),
        task('today'),
        task('today-done', {
          status: 'done',
          completed_at: '2026-12-01T12:00:00Z',
        }),
        task('tomorrow', { due_date: '2026-12-02' }),
        task('done-yesterday', {
          status: 'done',
          due_date: '2026-12-02',
          completed_at: '2026-11-30T12:00:00Z',
        }),
      ],
      now,
    )

    expect(summary).toEqual({ overdue: 1, today: 1, soon: 1, doneToday: 1 })
  })
})
