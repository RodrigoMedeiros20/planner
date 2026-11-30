import { useState, type MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { LoaderCircle } from 'lucide-react'
import { useDeleteBoardMutation, type Board } from '@/entities/board'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/shared/ui/alert-dialog'
import { FormError } from '@/shared/ui/form-error'
import { toast } from 'sonner'

type DeleteBoardDialogProps = {
  board: Board
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function DeleteBoardDialog({
  board,
  open,
  onOpenChange,
}: DeleteBoardDialogProps) {
  const { t } = useTranslation()
  const [deleteBoard, { isLoading }] = useDeleteBoardMutation()
  const [hasError, setHasError] = useState(false)

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) setHasError(false)
    onOpenChange(nextOpen)
  }

  async function handleDelete(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault()
    setHasError(false)

    try {
      await deleteBoard(board.id).unwrap()
      toast.success(t('boards.toast.deleted', { name: board.name }))
      handleOpenChange(false)
    } catch {
      setHasError(true)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-lg font-bold">
            {t('boards.delete.title', { name: board.name })}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {t('boards.delete.description')}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <FormError message={hasError ? t('boards.delete.error') : null} />

        <AlertDialogFooter>
          <AlertDialogCancel className="h-11 px-4">
            {t('common.cancel')}
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={handleDelete}
            disabled={isLoading}
            className="h-11 px-4"
          >
            {isLoading && (
              <LoaderCircle className="animate-spin" aria-hidden="true" />
            )}
            {t('boards.delete.confirm')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
