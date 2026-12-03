import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Ellipsis, Pencil, Trash2 } from 'lucide-react'
import type { Task } from '@/entities/task'
import { Button } from '@/shared/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu'
import { useDeleteTaskWithUndo } from '../model/useDeleteTaskWithUndo'
import { TaskFormDialog } from './TaskFormDialog'

type TaskActionsMenuProps = {
  task: Task
  insideBoard?: boolean
  children?: ReactNode
}

export function TaskActionsMenu({
  task,
  insideBoard = false,
  children,
}: TaskActionsMenuProps) {
  const { t } = useTranslation()
  const [isEditing, setIsEditing] = useState(false)
  const deleteWithUndo = useDeleteTaskWithUndo()

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={t('tasks.actions.label', { title: task.title })}
            className="text-muted-foreground size-11 shrink-0"
          >
            <Ellipsis className="size-5" aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem
            onSelect={() => setIsEditing(true)}
            className="py-2"
          >
            <Pencil aria-hidden="true" />
            {t('tasks.actions.edit')}
          </DropdownMenuItem>
          {children && (
            <>
              <DropdownMenuSeparator />
              {children}
              <DropdownMenuSeparator />
            </>
          )}
          <DropdownMenuItem
            variant="destructive"
            onSelect={() => deleteWithUndo(task)}
            className="py-2"
          >
            <Trash2 aria-hidden="true" />
            {t('tasks.actions.delete')}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <TaskFormDialog
        task={task}
        boardId={insideBoard ? task.board_id : undefined}
        open={isEditing}
        onOpenChange={setIsEditing}
      />
    </>
  )
}
