import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import {
  useCreateTaskMutation,
  useUpdateTaskMutation,
  type Task,
} from '@/entities/task'
import { toTaskInput, type TaskFormValues } from './taskForm'

export function useSaveTask(task?: Task) {
  const { t } = useTranslation()
  const [createTask, createState] = useCreateTaskMutation()
  const [updateTask, updateState] = useUpdateTaskMutation()

  async function saveTask(values: TaskFormValues) {
    const input = toTaskInput(values)

    try {
      if (task) {
        await updateTask({ id: task.id, ...input }).unwrap()
        toast.success(t('tasks.toast.updated', { title: input.title }))
      } else {
        await createTask(input).unwrap()
        toast.success(t('tasks.toast.created', { title: input.title }))
      }
      return true
    } catch {
      return false
    }
  }

  return {
    saveTask,
    isSaving: createState.isLoading || updateState.isLoading,
    hasError: createState.isError || updateState.isError,
  }
}
