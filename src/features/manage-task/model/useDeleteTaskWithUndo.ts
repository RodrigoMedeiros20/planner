import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import {
  useDeleteTaskMutation,
  useRestoreTaskMutation,
  type Task,
} from '@/entities/task'

const UNDO_DURATION_MS = 6000

export function useDeleteTaskWithUndo() {
  const { t } = useTranslation()
  const [deleteTask] = useDeleteTaskMutation()
  const [restoreTask] = useRestoreTaskMutation()

  async function undo(task: Task) {
    try {
      await restoreTask(task).unwrap()
      toast.success(t('tasks.toast.restored', { title: task.title }))
    } catch {
      toast.error(t('tasks.toast.restoreError'))
    }
  }

  return async function deleteWithUndo(task: Task) {
    try {
      const deleted = await deleteTask(task.id).unwrap()
      toast.success(t('tasks.toast.deleted', { title: task.title }), {
        duration: UNDO_DURATION_MS,
        action: {
          label: t('common.undo'),
          onClick: () => undo(deleted),
        },
      })
    } catch {
      toast.error(t('tasks.toast.deleteError'))
    }
  }
}
