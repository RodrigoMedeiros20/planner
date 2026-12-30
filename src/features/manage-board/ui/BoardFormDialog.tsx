import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { LoaderCircle } from 'lucide-react'
import type { Board, BoardColor } from '@/entities/board'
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
import { useSaveBoard } from '../model/useSaveBoard'
import { BoardColorPicker } from './BoardColorPicker'

type BoardFormDialogProps = {
  board?: Board
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function BoardFormDialog({ open, ...props }: BoardFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={props.onOpenChange}>
      <DialogContent showCloseButton={false}>
        <BoardForm {...props} />
      </DialogContent>
    </Dialog>
  )
}

function BoardForm({
  board,
  onOpenChange,
}: Omit<BoardFormDialogProps, 'open'>) {
  const { t } = useTranslation()
  const { saveBoard, isSaving, hasError } = useSaveBoard(board)
  const [isNameMissing, setIsNameMissing] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name')).trim()
    const color = formData.get('color') as BoardColor

    setIsNameMissing(!name)
    if (!name) return

    if (await saveBoard({ name, color })) onOpenChange(false)
  }

  function getErrorMessage() {
    if (isNameMissing) return t('boards.form.nameRequired')
    if (hasError) return t('boards.form.saveError')
    return null
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <DialogHeader>
        <DialogTitle className="text-lg font-bold">
          {board ? t('boards.form.editTitle') : t('boards.form.createTitle')}
        </DialogTitle>
        <DialogDescription>{t('boards.form.description')}</DialogDescription>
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

      <FormError message={getErrorMessage()} />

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
  )
}
