import { describe, expect, it } from 'vitest'
import { formatTaskDue } from './formatTaskDue'

// Tuesday, December 1st 2026, 10:00
const now = new Date(2026, 11, 1, 10, 0)

describe('formatTaskDue', () => {
  it('names yesterday, today and tomorrow', () => {
    expect(
      formatTaskDue({ due_date: '2026-11-30', due_time: null }, 'pt-BR', now),
    ).toBe('Ontem')
    expect(
      formatTaskDue({ due_date: '2026-12-01', due_time: null }, 'pt-BR', now),
    ).toBe('Hoje')
    expect(
      formatTaskDue({ due_date: '2026-12-02', due_time: null }, 'en', now),
    ).toBe('Tomorrow')
  })

  it('shows the date when the task is further away', () => {
    expect(
      formatTaskDue({ due_date: '2026-12-10', due_time: null }, 'pt-BR', now),
    ).toBe('10 de dez.')
  })

  it('adds the time when the task has one', () => {
    expect(
      formatTaskDue(
        { due_date: '2026-12-01', due_time: '18:30:00' },
        'pt-BR',
        now,
      ),
    ).toBe('Hoje, 18:30')
    expect(
      formatTaskDue(
        { due_date: '2026-12-10', due_time: '18:30:00' },
        'en',
        now,
      ),
    ).toBe('Dec 10, 06:30 PM')
  })
})
