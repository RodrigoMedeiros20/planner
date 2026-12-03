import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus } from 'lucide-react'
import type { TaskStatus } from '@/entities/task'
import { Button } from '@/shared/ui/button'
import { TaskFormDialog } from './TaskFormDialog'

type CreateTaskButtonProps = {
  boardId?: string
  status?: TaskStatus
  compact?: boolean
}

export function CreateTaskButton({
  boardId,
  status,
  compact = false,
}: CreateTaskButtonProps) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  return (
    <>
      {compact ? (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setOpen(true)}
          aria-label={
            status
              ? t('tasks.createIn', { status: t(`tasks.status.${status}`) })
              : t('tasks.create')
          }
          className="text-muted-foreground size-11"
        >
          <Plus className="size-5" aria-hidden="true" />
        </Button>
      ) : (
        <Button
          type="button"
          onClick={() => setOpen(true)}
          className="h-11 gap-2 px-4"
        >
          <Plus aria-hidden="true" />
          {t('tasks.create')}
        </Button>
      )}
      <TaskFormDialog
        boardId={boardId}
        status={status}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  )
}
