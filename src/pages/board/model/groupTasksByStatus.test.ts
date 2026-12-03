import { describe, expect, it } from 'vitest'
import type { Task, TaskStatus } from '@/entities/task'
import { groupTasksByStatus } from './groupTasksByStatus'

function task(id: string, status: TaskStatus) {
  return { id, status } as Task
}

describe('groupTasksByStatus', () => {
  it('puts each task in the column of its status and keeps the order', () => {
    const groups = groupTasksByStatus([
      task('a', 'todo'),
      task('b', 'done'),
      task('c', 'todo'),
      task('d', 'doing'),
    ])

    expect(groups.todo.map((item) => item.id)).toEqual(['a', 'c'])
    expect(groups.doing.map((item) => item.id)).toEqual(['d'])
    expect(groups.done.map((item) => item.id)).toEqual(['b'])
  })

  it('returns empty columns when there are no tasks', () => {
    expect(groupTasksByStatus([])).toEqual({ todo: [], doing: [], done: [] })
  })
})
