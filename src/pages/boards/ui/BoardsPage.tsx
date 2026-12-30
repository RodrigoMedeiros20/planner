import { useTranslation } from 'react-i18next'
import { LayoutGrid } from 'lucide-react'
import {
  BoardCard,
  BoardCardSkeleton,
  useGetBoardsQuery,
} from '@/entities/board'
import { BoardActionsMenu, CreateBoardButton } from '@/features/manage-board'
import { EmptyState } from '@/shared/ui/empty-state'
import { LoadError } from '@/shared/ui/load-error'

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

      {isError && <LoadError title={t('boards.loadError')} onRetry={refetch} />}

      {boards && boards.length === 0 && (
        <EmptyState
          icon={LayoutGrid}
          title={t('boards.empty.title')}
          description={t('boards.empty.description')}
          action={<CreateBoardButton />}
        />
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
