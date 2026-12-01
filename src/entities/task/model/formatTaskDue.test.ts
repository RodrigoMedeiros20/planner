import { describe, expect, it } from 'vitest'
import { formatTaskDue } from './formatTaskDue'

describe('formatTaskDue', () => {
  it('shows only the date when the task has no time', () => {
    expect(
      formatTaskDue({ due_date: '2026-12-03', due_time: null }, 'pt-BR'),
    ).toBe('3 de dez.')
  })

  it('adds the time when the task has one', () => {
    expect(
      formatTaskDue({ due_date: '2026-12-03', due_time: '18:30:00' }, 'en'),
    ).toBe('Dec 3, 06:30 PM')
  })
})
