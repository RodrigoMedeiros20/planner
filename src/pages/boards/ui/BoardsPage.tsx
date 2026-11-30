import { useTranslation } from 'react-i18next'
import { CircleAlert, LayoutGrid, RotateCw } from 'lucide-react'
import {
  BoardCard,
  BoardCardSkeleton,
  useGetBoardsQuery,
} from '@/entities/board'
import { BoardActionsMenu, CreateBoardButton } from '@/features/manage-board'
import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'

const gridClassName =
  'grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-3.5'

export function BoardsPage() {
  const { t } = useTranslation()
  const { data: boards, isLoading, isError, refetch } = useGetBoardsQuery()

  return (
    <section className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">
            {t('boards.title')}
          </h1>
          <p className="text-muted-foreground">{t('boards.description')}</p>
        </div>
        {boards && boards.length > 0 && <CreateBoardButton />}
      </div>

      {isLoading && (
        <div
          role="status"
          aria-label={t('common.loading')}
          className={gridClassName}
        >
          <BoardCardSkeleton />
          <BoardCardSkeleton />
          <BoardCardSkeleton />
        </div>
      )}

      {isError && (
        <Alert variant="destructive" className="animate-rise max-w-md">
          <CircleAlert aria-hidden="true" />
          <AlertTitle>{t('boards.loadError')}</AlertTitle>
          <AlertDescription>
            <Button
              type="button"
              variant="outline"
              onClick={() => refetch()}
              className="text-foreground mt-2 h-11 gap-2 px-4"
            >
              <RotateCw aria-hidden="true" />
              {t('common.retry')}
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {boards && boards.length === 0 && (
        <div className="border-border animate-rise flex flex-col items-center gap-3 rounded-[18px] border border-dashed px-6 py-12 text-center">
          <span className="bg-accent text-accent-foreground flex size-12 items-center justify-center rounded-full">
            <LayoutGrid className="size-6" aria-hidden="true" />
          </span>
          <p className="font-semibold">{t('boards.empty.title')}</p>
          <p className="text-muted-foreground max-w-sm text-sm">
            {t('boards.empty.description')}
          </p>
          <div className="mt-2">
            <CreateBoardButton />
          </div>
        </div>
      )}

      {boards && boards.length > 0 && (
        <ul className={gridClassName}>
          {boards.map((board, index) => (
            <li key={board.id}>
              <BoardCard
                board={board}
                actions={<BoardActionsMenu board={board} />}
                style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
