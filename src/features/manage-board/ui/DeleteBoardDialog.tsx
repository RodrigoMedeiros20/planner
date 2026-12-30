import type { MouseEvent } from 'react'
import type { Board } from '@/entities/board'
import { useDeleteBoard } from '../model/useDeleteBoard'
import { useTranslation } from 'react-i18next'
import { LoaderCircle } from 'lucide-react'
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
  const { deleteBoard, isDeleting, hasError, reset } = useDeleteBoard(board)

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) reset()
    onOpenChange(nextOpen)
  }

  async function handleDelete(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault()
    if (await deleteBoard()) handleOpenChange(false)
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
            disabled={isDeleting}
            className="h-11 px-4"
          >
            {isDeleting && (
              <LoaderCircle className="animate-spin" aria-hidden="true" />
            )}
            {t('boards.delete.confirm')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
