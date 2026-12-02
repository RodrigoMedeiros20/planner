import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { useSetTaskStatusMutation, type Task } from '@/entities/task'

type TaskDoneCheckboxProps = {
  task: Pick<Task, 'id' | 'title' | 'status'>
}

export function TaskDoneCheckbox({ task }: TaskDoneCheckboxProps) {
  const { t } = useTranslation()
  const [setTaskStatus] = useSetTaskStatusMutation()
  const isDone = task.status === 'done'

  async function toggle() {
    try {
      await setTaskStatus({
        id: task.id,
        status: isDone ? 'todo' : 'done',
      }).unwrap()
    } catch {
      toast.error(t('tasks.toast.statusError'))
    }
  }

  return (
    <label className="flex size-11 shrink-0 cursor-pointer items-center justify-center">
      <input
        type="checkbox"
        checked={isDone}
        onChange={toggle}
        aria-label={t('tasks.markDone', { title: task.title })}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="border-input peer-checked:border-primary peer-checked:bg-primary text-primary-foreground peer-focus-visible:ring-ring/50 flex size-6 items-center justify-center rounded-[8px] border-2 transition-[background-color,border-color,scale] duration-200 peer-focus-visible:ring-3 active:scale-90"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-3.5"
        >
          <path
            d="M5 12.5l4.5 4.5L19 7.5"
            pathLength={1}
            className={`transition-[stroke-dashoffset] duration-300 ease-out [stroke-dasharray:1] ${isDone ? '[stroke-dashoffset:0]' : '[stroke-dashoffset:1]'}`}
          />
        </svg>
      </span>
    </label>
  )
}
