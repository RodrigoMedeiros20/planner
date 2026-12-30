import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import {
  useCreateBoardMutation,
  useUpdateBoardMutation,
  type Board,
  type BoardInput,
} from '@/entities/board'

export function useSaveBoard(board?: Board) {
  const { t } = useTranslation()
  const [createBoard, createState] = useCreateBoardMutation()
  const [updateBoard, updateState] = useUpdateBoardMutation()

  async function saveBoard(input: BoardInput) {
    try {
      if (board) {
        await updateBoard({ id: board.id, ...input }).unwrap()
        toast.success(t('boards.toast.updated', { name: input.name }))
      } else {
        await createBoard(input).unwrap()
        toast.success(t('boards.toast.created', { name: input.name }))
      }
      return true
    } catch {
      return false
    }
  }

  return {
    saveBoard,
    isSaving: createState.isLoading || updateState.isLoading,
    hasError: createState.isError || updateState.isError,
  }
}
