import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { useDeleteBoardMutation, type Board } from '@/entities/board'

export function useDeleteBoard(board: Board) {
  const { t } = useTranslation()
  const [deleteBoardById, { isLoading, isError, reset }] =
    useDeleteBoardMutation()

  async function deleteBoard() {
    try {
      await deleteBoardById(board.id).unwrap()
      toast.success(t('boards.toast.deleted', { name: board.name }))
      return true
    } catch {
      return false
    }
  }

  return { deleteBoard, isDeleting: isLoading, hasError: isError, reset }
}
