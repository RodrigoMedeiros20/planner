import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { LoaderCircle } from 'lucide-react'
import {
  useCreateBoardMutation,
  useUpdateBoardMutation,
  type Board,
  type BoardColor,
} from '@/entities/board'
import { Button } from '@/shared/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog'
import { FormError } from '@/shared/ui/form-error'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { BoardColorPicker } from './BoardColorPicker'
import { toast } from 'sonner'

type ErrorKey = 'boards.form.nameRequired' | 'boards.form.saveError'

type BoardFormDialogProps = {
  board?: Board
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function BoardFormDialog({
  board,
  open,
  onOpenChange,
}: BoardFormDialogProps) {
  const { t } = useTranslation()
  const [createBoard, createState] = useCreateBoardMutation()
  const [updateBoard, updateState] = useUpdateBoardMutation()
  const [errorKey, setErrorKey] = useState<ErrorKey | null>(null)
  const isSaving = createState.isLoading || updateState.isLoading

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) setErrorKey(null)
    onOpenChange(nextOpen)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name')).trim()
    const color = formData.get('color') as BoardColor

    if (!name) {
      setErrorKey('boards.form.nameRequired')
      return
    }

    setErrorKey(null)

    try {
      if (board) {
        await updateBoard({ id: board.id, name, color }).unwrap()
        toast.success(t('boards.toast.updated', { name }))
      } else {
        await createBoard({ name, color }).unwrap()
        toast.success(t('boards.toast.created', { name }))
      }
      handleOpenChange(false)
    } catch {
      setErrorKey('boards.form.saveError')
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent showCloseButton={false}>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold">
              {board
                ? t('boards.form.editTitle')
                : t('boards.form.createTitle')}
            </DialogTitle>
            <DialogDescription>
              {t('boards.form.description')}
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-2">
            <Label htmlFor="board-name">{t('boards.form.name')}</Label>
            <Input
              id="board-name"
              name="name"
              defaultValue={board?.name}
              placeholder={t('boards.form.namePlaceholder')}
              maxLength={60}
              required
              autoComplete="off"
              className="h-11"
            />
          </div>

          <BoardColorPicker defaultValue={board?.color ?? 'lilac'} />

          <FormError message={errorKey && t(errorKey)} />

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline" className="h-11 px-4">
                {t('common.cancel')}
              </Button>
            </DialogClose>
            <Button type="submit" disabled={isSaving} className="h-11 px-4">
              {isSaving && (
                <LoaderCircle className="animate-spin" aria-hidden="true" />
              )}
              {board ? t('common.save') : t('boards.form.create')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
