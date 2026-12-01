import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { TaskFormDialog } from './TaskFormDialog'

type CreateTaskButtonProps = {
  defaultBoardId?: string
}

export function CreateTaskButton({ defaultBoardId }: CreateTaskButtonProps) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        type="button"
        onClick={() => setOpen(true)}
        className="h-11 gap-2 px-4"
      >
        <Plus aria-hidden="true" />
        {t('tasks.create')}
      </Button>
      <TaskFormDialog
        defaultBoardId={defaultBoardId}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  )
}
