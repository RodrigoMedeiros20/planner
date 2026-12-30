import { useTranslation } from 'react-i18next'
import { TaskRow, taskStatuses, type Task } from '@/entities/task'
import { useDefaultDueSoonHours } from '@/entities/user-settings'
import {
  MoveTaskMenuItems,
  TaskDoneCheckbox,
} from '@/features/change-task-status'
import { CreateTaskButton, TaskActionsMenu } from '@/features/manage-task'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs'
import { groupTasksByStatus } from '../model/groupTasksByStatus'
import { StatusColumn } from './StatusColumn'

type BoardColumnsProps = {
  boardId: string
  tasks: Task[]
  now: Date
}

export function BoardColumns({ boardId, tasks, now }: BoardColumnsProps) {
  const { t } = useTranslation()
  const defaultDueSoonHours = useDefaultDueSoonHours()
  const groups = groupTasksByStatus(tasks)

  return (
    <div className="@container">
      <Tabs defaultValue="todo" className="gap-4">
        <TabsList
          aria-label={t('board.columnsLabel')}
          className="w-full group-data-horizontal/tabs:h-11 @3xl:hidden"
        >
          {taskStatuses.map((status) => (
            <TabsTrigger key={status} value={status} className="gap-2">
              {t(`tasks.status.${status}`)}{' '}
              <span className="text-muted-foreground text-xs tabular-nums">
                {groups[status].length}
              </span>
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="grid gap-4 @3xl:grid-cols-3 @3xl:items-start">
          {taskStatuses.map((status, columnIndex) => (
            <TabsContent
              key={status}
              value={status}
              forceMount
              style={{ animationDelay: `${columnIndex * 80}ms` }}
              className="animate-rise focus-visible:ring-ring/50 rounded-[18px] focus-visible:ring-3 data-[state=inactive]:hidden @3xl:data-[state=inactive]:block"
            >
              <StatusColumn
                status={status}
                count={groups[status].length}
                action={
                  <CreateTaskButton boardId={boardId} status={status} compact />
                }
              >
                {groups[status].map((task, index) => (
                  <li key={task.id}>
                    <TaskRow
                      task={task}
                      now={now}
                      defaultDueSoonHours={defaultDueSoonHours}
                      showStatus={false}
                      leading={<TaskDoneCheckbox task={task} />}
                      actions={
                        <TaskActionsMenu task={task} insideBoard>
                          <MoveTaskMenuItems task={task} />
                        </TaskActionsMenu>
                      }
                      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
                    />
                  </li>
                ))}
              </StatusColumn>
            </TabsContent>
          ))}
        </div>
      </Tabs>
    </div>
  )
}
