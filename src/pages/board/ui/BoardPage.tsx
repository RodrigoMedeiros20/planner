import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'
import { ArrowLeft, CircleAlert, ListTodo, RotateCw } from 'lucide-react'
import { boardColorClasses, useGetBoardsQuery } from '@/entities/board'
import {
  TaskRow,
  TaskRowSkeleton,
  useGetBoardTasksQuery,
} from '@/entities/task'
import { CreateTaskButton, TaskActionsMenu } from '@/features/manage-task'
import { routePaths } from '@/shared/config/routes'
import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'
import { Skeleton } from '@/shared/ui/skeleton'
import { useNow } from '@/shared/lib/useNow'
import { TaskDoneCheckbox } from '@/features/change-task-status'

export function BoardPage() {
  const { t } = useTranslation()
  const { boardId = '' } = useParams()
  const now = useNow()

  const { board, isLoading: isLoadingBoard } = useGetBoardsQuery(undefined, {
    selectFromResult: ({ data, isLoading }) => ({
      board: data?.find((item) => item.id === boardId),
      isLoading,
    }),
  })
  const {
    data: tasks,
    isLoading: isLoadingTasks,
    isError,
    refetch,
  } = useGetBoardTasksQuery(boardId, { skip: !board })

  const backLink = (
    <Link
      to={routePaths.boards}
      className="text-muted-foreground hover:text-foreground flex w-fit items-center gap-1.5 text-sm font-medium transition-colors"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      {t('nav.boards')}
    </Link>
  )

  if (isLoadingBoard) {
    return (
      <div
        role="status"
        aria-label={t('common.loading')}
        className="flex flex-col gap-6"
      >
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-9 w-64" />
      </div>
    )
  }

  if (!board) {
    return (
      <section className="flex flex-col gap-6">
        {backLink}
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">
            {t('board.notFound.title')}
          </h1>
          <p className="text-muted-foreground">
            {t('board.notFound.description')}
          </p>
        </div>
      </section>
    )
  }

  const colors = boardColorClasses[board.color]
  const doneCount = tasks?.filter((task) => task.status === 'done').length ?? 0

  return (
    <section className="flex flex-col gap-8">
      <div className="flex flex-col gap-5">
        {backLink}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3.5">
            <span
              aria-hidden="true"
              className={`${colors.soft} flex size-12 shrink-0 items-center justify-center rounded-[14px]`}
            >
              <span className={`${colors.solid} size-4 rounded-[5px]`} />
            </span>
            <div className="flex min-w-0 flex-col gap-1">
              <h1 className="truncate text-3xl font-bold tracking-tight">
                {board.name}
              </h1>
              {tasks && (
                <p className="text-muted-foreground text-sm">
                  {t('board.taskCount', { count: tasks.length })} ·{' '}
                  {t('board.doneCount', { count: doneCount })}
                </p>
              )}
            </div>
          </div>
          <CreateTaskButton boardId={board.id} />
        </div>
      </div>

      {isLoadingTasks && (
        <div
          role="status"
          aria-label={t('common.loading')}
          className="flex flex-col gap-2.5"
        >
          <TaskRowSkeleton />
          <TaskRowSkeleton />
          <TaskRowSkeleton />
        </div>
      )}

      {isError && (
        <Alert variant="destructive" className="animate-rise max-w-md">
          <CircleAlert aria-hidden="true" />
          <AlertTitle>{t('board.loadError')}</AlertTitle>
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

      {tasks && tasks.length === 0 && (
        <div className="border-border animate-rise flex flex-col items-center gap-3 rounded-[18px] border border-dashed px-6 py-12 text-center">
          <span className="bg-accent text-accent-foreground flex size-12 items-center justify-center rounded-full">
            <ListTodo className="size-6" aria-hidden="true" />
          </span>
          <p className="font-semibold">{t('board.empty.title')}</p>
          <p className="text-muted-foreground max-w-sm text-sm">
            {t('board.empty.description')}
          </p>
        </div>
      )}

      {tasks && tasks.length > 0 && (
        <ul className="flex flex-col gap-2.5">
          {tasks.map((task, index) => (
            <li key={task.id}>
              <TaskRow
                task={task}
                now={now}
                leading={<TaskDoneCheckbox task={task} />}
                actions={<TaskActionsMenu task={task} insideBoard />}
                style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
