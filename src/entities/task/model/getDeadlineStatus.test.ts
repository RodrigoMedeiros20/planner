import { describe, expect, it } from 'vitest'
import { getDeadlineStatus } from './getDeadlineStatus'

// Tuesday, December 1st 2026, 10:00
const now = new Date(2026, 11, 1, 10, 0)

function task(
  overrides: Partial<Parameters<typeof getDeadlineStatus>[0]> = {},
) {
  return {
    status: 'todo' as const,
    due_date: '2026-12-01',
    due_time: null,
    due_soon_hours: null,
    ...overrides,
  }
}

describe('getDeadlineStatus', () => {
  it('ignores the deadline of a finished task', () => {
    expect(
      getDeadlineStatus(task({ status: 'done', due_date: '2026-11-20' }), now),
    ).toBe('done')
  })

  describe('overdue', () => {
    it('is overdue when the due date has passed', () => {
      expect(getDeadlineStatus(task({ due_date: '2026-11-30' }), now)).toBe(
        'overdue',
      )
    })

    it('is overdue when the due time today has passed', () => {
      expect(getDeadlineStatus(task({ due_time: '09:30:00' }), now)).toBe(
        'overdue',
      )
    })
  })

  describe('due today', () => {
    it('is due today all day long when the task has no time', () => {
      const lateEvening = new Date(2026, 11, 1, 23, 59)

      expect(getDeadlineStatus(task(), lateEvening)).toBe('today')
    })

    it('is due today when the due time is later today', () => {
      expect(getDeadlineStatus(task({ due_time: '18:00:00' }), now)).toBe(
        'today',
      )
    })
  })

  describe('due soon', () => {
    it('uses one day as the default period', () => {
      expect(getDeadlineStatus(task({ due_date: '2026-12-02' }), now)).toBe(
        'soon',
      )
      expect(getDeadlineStatus(task({ due_date: '2026-12-03' }), now)).toBe(
        'onTrack',
      )
    })

    it('counts the hours left when the task has a time', () => {
      const tomorrowMorning = task({
        due_date: '2026-12-02',
        due_time: '09:00:00',
      })
      const tomorrowEvening = task({
        due_date: '2026-12-02',
        due_time: '11:00:00',
      })

      expect(getDeadlineStatus(tomorrowMorning, now)).toBe('soon')
      expect(getDeadlineStatus(tomorrowEvening, now)).toBe('onTrack')
    })

    it('uses the period chosen for the task', () => {
      const inFiveDays = { due_date: '2026-12-06' }

      expect(
        getDeadlineStatus(task({ ...inFiveDays, due_soon_hours: 168 }), now),
      ).toBe('soon')
      expect(
        getDeadlineStatus(task({ ...inFiveDays, due_soon_hours: 48 }), now),
      ).toBe('onTrack')
    })

    it('uses a short period down to the hour', () => {
      const lateNight = new Date(2026, 11, 1, 23, 0)
      const earlyTomorrow = { due_date: '2026-12-02', due_time: '01:00:00' }

      expect(
        getDeadlineStatus(
          task({ ...earlyTomorrow, due_soon_hours: 3 }),
          lateNight,
        ),
      ).toBe('soon')
      expect(
        getDeadlineStatus(
          task({ ...earlyTomorrow, due_soon_hours: 1 }),
          lateNight,
        ),
      ).toBe('onTrack')
    })

    it('uses the default period from the settings when given', () => {
      const inTwoDays = task({ due_date: '2026-12-03' })

      expect(getDeadlineStatus(inTwoDays, now, 48)).toBe('soon')
    })
  })

  it('is on track when the deadline is far away', () => {
    expect(getDeadlineStatus(task({ due_date: '2026-12-20' }), now)).toBe(
      'onTrack',
    )
  })
})
