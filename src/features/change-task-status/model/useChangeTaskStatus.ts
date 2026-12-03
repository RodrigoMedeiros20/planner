import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { useSetTaskStatusMutation, type TaskStatus } from '@/entities/task'

export function useChangeTaskStatus() {
  const { t } = useTranslation()
  const [setTaskStatus] = useSetTaskStatusMutation()

  return async function changeTaskStatus(id: string, status: TaskStatus) {
    try {
      await setTaskStatus({ id, status }).unwrap()
    } catch {
      toast.error(t('tasks.toast.statusError'))
    }
  }
}
