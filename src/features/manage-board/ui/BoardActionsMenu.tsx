import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Ellipsis, Pencil, Trash2 } from 'lucide-react'
import type { Board } from '@/entities/board'
import { Button } from '@/shared/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu'
import { BoardFormDialog } from './BoardFormDialog'
import { DeleteBoardDialog } from './DeleteBoardDialog'

type BoardActionsMenuProps = {
  board: Board
}

export function BoardActionsMenu({ board }: BoardActionsMenuProps) {
  const { t } = useTranslation()
  const [openDialog, setOpenDialog] = useState<'edit' | 'delete' | null>(null)

  function closeDialog() {
    setOpenDialog(null)
  }

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={t('boards.actions.label', { name: board.name })}
            className="text-muted-foreground size-11 shrink-0"
          >
            <Ellipsis className="size-5" aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuItem
            onSelect={() => setOpenDialog('edit')}
            className="py-2"
          >
            <Pencil aria-hidden="true" />
            {t('boards.actions.edit')}
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            onSelect={() => setOpenDialog('delete')}
            className="py-2"
          >
            <Trash2 aria-hidden="true" />
            {t('boards.actions.delete')}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <BoardFormDialog
        board={board}
        open={openDialog === 'edit'}
        onOpenChange={(open) => !open && closeDialog()}
      />
      <DeleteBoardDialog
        board={board}
        open={openDialog === 'delete'}
        onOpenChange={(open) => !open && closeDialog()}
      />
    </>
  )
}
