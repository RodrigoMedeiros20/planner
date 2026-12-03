import { useTranslation } from 'react-i18next'
import { taskStatuses, type Task } from '@/entities/task'
import {
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from '@/shared/ui/dropdown-menu'
import { useChangeTaskStatus } from '../model/useChangeTaskStatus'

type MoveTaskMenuItemsProps = {
  task: Pick<Task, 'id' | 'status'>
}

export function MoveTaskMenuItems({ task }: MoveTaskMenuItemsProps) {
  const { t } = useTranslation()
  const changeTaskStatus = useChangeTaskStatus()

  function move(value: string) {
    const status = taskStatuses.find((item) => item === value)
    if (status && status !== task.status) changeTaskStatus(task.id, status)
  }

  return (
    <>
      <DropdownMenuLabel className="text-muted-foreground text-xs">
        {t('tasks.actions.moveTo')}
      </DropdownMenuLabel>
      <DropdownMenuRadioGroup value={task.status} onValueChange={move}>
        {taskStatuses.map((status) => (
          <DropdownMenuRadioItem key={status} value={status} className="py-2">
            {t(`tasks.status.${status}`)}
          </DropdownMenuRadioItem>
        ))}
      </DropdownMenuRadioGroup>
    </>
  )
}
