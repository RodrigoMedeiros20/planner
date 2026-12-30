import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { LayoutGrid, PartyPopper } from 'lucide-react'
import { BoardTag, useGetBoardsQuery } from '@/entities/board'
import { getUserName, useSession } from '@/entities/session'
import { useDefaultDueSoonHours } from '@/entities/user-settings'
import {
  TaskRow,
  TaskRowSkeleton,
  useGetTasksQuery,
  type Task,
} from '@/entities/task'
import { CreateTaskButton, TaskActionsMenu } from '@/features/manage-task'
import {
  TaskDoneCheckbox,
  MoveTaskMenuItems,
} from '@/features/change-task-status'
import { routePaths } from '@/shared/config/routes'
import { useNow } from '@/shared/lib/useNow'
import { Button } from '@/shared/ui/button'
import { Skeleton } from '@/shared/ui/skeleton'
import { groupHomeTasks } from '../model/groupHomeTasks'
import { HomeHeader } from './HomeHeader'
import { SummaryCards } from './SummaryCards'
import { TaskSection } from './TaskSection'
import { EmptyState } from '@/shared/ui/empty-state'
import { LoadError } from '@/shared/ui/load-error'

export function HomePage() {
  const { t } = useTranslation()
  const { session } = useSession()
  const now = useNow()
  const boards = useGetBoardsQuery()
  const tasks = useGetTasksQuery()
  const defaultDueSoonHours = useDefaultDueSoonHours()

  const isLoading = boards.isLoading || tasks.isLoading
  const isError = boards.isError || tasks.isError
  const hasBoards = (boards.data?.length ?? 0) > 0

  const header = (
    <HomeHeader
      name={getUserName(session)}
      now={now}
      action={hasBoards && <CreateTaskButton />}
    />
  )

  if (isLoading) {
    return (
      <div className="flex flex-col gap-8">
        {header}
        <div
          role="status"
          aria-label={t('common.loading')}
          className="flex flex-col gap-8"
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[0, 1, 2, 3].map((item) => (
              <Skeleton key={item} className="h-[86px] rounded-[16px]" />
            ))}
          </div>
          <div className="flex flex-col gap-2.5">
            <TaskRowSkeleton />
            <TaskRowSkeleton />
          </div>
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="flex flex-col gap-8">
        {header}
        <LoadError
          title={t('home.loadError')}
          onRetry={() => {
            boards.refetch()
            tasks.refetch()
          }}
        />
      </div>
    )
  }

  if (!hasBoards) {
    return (
      <div className="flex flex-col gap-8">
        {header}
        <EmptyState
          icon={LayoutGrid}
          title={t('home.noBoards.title')}
          description={t('home.noBoards.description')}
          action={
            <Button asChild className="h-11 px-4">
              <Link to={routePaths.boards}>{t('home.noBoards.action')}</Link>
            </Button>
          }
        />
      </div>
    )
  }

  const boardById = new Map(boards.data?.map((board) => [board.id, board]))
  const { overdue, today, upcoming, summary } = groupHomeTasks(
    tasks.data ?? [],
    now,
    defaultDueSoonHours,
  )
  const isEmpty = overdue.length + today.length + upcoming.length === 0

  function renderTasks(list: Task[]) {
    return list.map((task, index) => {
      const board = boardById.get(task.board_id)

      return (
        <li key={task.id}>
          <TaskRow
            task={task}
            now={now}
            defaultDueSoonHours={defaultDueSoonHours}
            leading={<TaskDoneCheckbox task={task} />}
            context={board && <BoardTag board={board} />}
            actions={
              <TaskActionsMenu task={task}>
                <MoveTaskMenuItems task={task} />
              </TaskActionsMenu>
            }
            style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
          />
        </li>
      )
    })
  }

  return (
    <div className="flex flex-col gap-8">
      {header}
      <SummaryCards summary={summary} />

      {overdue.length > 0 && (
        <TaskSection title={t('home.sections.overdue')} count={summary.overdue}>
          {renderTasks(overdue)}
        </TaskSection>
      )}

      {today.length > 0 && (
        <TaskSection title={t('home.sections.today')} count={summary.today}>
          {renderTasks(today)}
        </TaskSection>
      )}

      {upcoming.length > 0 && (
        <TaskSection
          title={t('home.sections.upcoming')}
          count={upcoming.filter((task) => task.status !== 'done').length}
        >
          {renderTasks(upcoming)}
        </TaskSection>
      )}

      {isEmpty && (
        <EmptyState
          icon={PartyPopper}
          title={t('home.empty.title')}
          description={t('home.empty.description')}
        />
      )}
    </div>
  )
}
