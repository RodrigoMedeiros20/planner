import type { Task, TaskStatus } from '@/entities/task'

export function groupTasksByStatus(tasks: Task[]) {
  const groups: Record<TaskStatus, Task[]> = { todo: [], doing: [], done: [] }

  for (const task of tasks) {
    groups[task.status].push(task)
  }

  return groups
}
