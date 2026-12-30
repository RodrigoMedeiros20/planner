import { useState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { zodResolver } from '@hookform/resolvers/zod'
import { LoaderCircle } from 'lucide-react'
import { toast } from 'sonner'
import { useGetBoardsQuery } from '@/entities/board'
import {
  DEFAULT_DUE_SOON_HOURS,
  isDueSoonHours,
  dueSoonHourOptions,
  taskRecurrences,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  type Task,
  type TaskStatus,
} from '@/entities/task'
import { useDefaultDueSoonHours } from '@/entities/user-settings'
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
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/shared/ui/field'
import { FormError } from '@/shared/ui/form-error'
import { Input } from '@/shared/ui/input'
import { DatePicker } from '@/shared/ui/date-picker'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select'
import { Textarea } from '@/shared/ui/textarea'
import {
  getDefaultTaskFormValues,
  taskFormSchema,
  toTaskInput,
  type TaskFormError,
  type TaskFormValues,
} from '../model/taskForm'
import { StatusPicker } from './StatusPicker'
import { WeekdayPicker } from './WeekdayPicker'

type TaskFormDialogProps = {
  task?: Task
  boardId?: string
  open: boolean
  status?: TaskStatus
  onOpenChange: (open: boolean) => void
}

export function TaskFormDialog({ open, ...props }: TaskFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={props.onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg"
      >
        <TaskForm {...props} />
      </DialogContent>
    </Dialog>
  )
}

function TaskForm({
  task,
  boardId,
  onOpenChange,
  status,
}: Omit<TaskFormDialogProps, 'open'>) {
  const { t } = useTranslation()
  const { data: boards = [] } = useGetBoardsQuery()
  const currentBoard = boards.find((board) => board.id === boardId)
  const savedDueSoonHours = useDefaultDueSoonHours()
  const defaultDueSoonHours = isDueSoonHours(savedDueSoonHours)
    ? savedDueSoonHours
    : DEFAULT_DUE_SOON_HOURS
  const [createTask, createState] = useCreateTaskMutation()
  const [updateTask, updateState] = useUpdateTaskMutation()
  const [hasSaveError, setHasSaveError] = useState(false)
  const isSaving = createState.isLoading || updateState.isLoading

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: getDefaultTaskFormValues(task, boardId ?? '', status),
  })

  const recurrence = useWatch({ control, name: 'recurrence' })

  function errorText(message: string | undefined) {
    return message ? t(`tasks.form.errors.${message as TaskFormError}`) : null
  }

  async function onSubmit(values: TaskFormValues) {
    setHasSaveError(false)
    const input = toTaskInput(values)

    try {
      if (task) {
        await updateTask({ id: task.id, ...input }).unwrap()
        toast.success(t('tasks.toast.updated', { title: input.title }))
      } else {
        await createTask(input).unwrap()
        toast.success(t('tasks.toast.created', { title: input.title }))
      }
      onOpenChange(false)
    } catch {
      setHasSaveError(true)
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5"
    >
      <DialogHeader>
        <DialogTitle className="text-lg font-bold">
          {task ? t('tasks.form.editTitle') : t('tasks.form.createTitle')}
        </DialogTitle>
        <DialogDescription>
          {currentBoard
            ? t('tasks.form.descriptionInBoard', { board: currentBoard.name })
            : t('tasks.form.description')}
        </DialogDescription>
      </DialogHeader>

      <FieldGroup>
        <Field data-invalid={!!errors.title}>
          <FieldLabel htmlFor="task-title">{t('tasks.form.title')}</FieldLabel>
          <Input
            id="task-title"
            {...register('title')}
            maxLength={120}
            autoComplete="off"
            aria-invalid={!!errors.title}
            className="h-11"
          />
          <FieldError>{errorText(errors.title?.message)}</FieldError>
        </Field>

        {!boardId && (
          <Field data-invalid={!!errors.boardId}>
            <FieldLabel htmlFor="task-board">
              {t('tasks.form.board')}
            </FieldLabel>
            <Controller
              control={control}
              name="boardId"
              render={({ field }) => (
                <Select
                  name={field.name}
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger
                    id="task-board"
                    aria-invalid={!!errors.boardId}
                    className="w-full data-[size=default]:h-11"
                  >
                    <SelectValue
                      placeholder={t('tasks.form.boardPlaceholder')}
                    />
                  </SelectTrigger>
                  <SelectContent position="popper">
                    {boards.map((board) => (
                      <SelectItem
                        key={board.id}
                        value={board.id}
                        className="py-2"
                      >
                        {board.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            <FieldError>{errorText(errors.boardId?.message)}</FieldError>
          </Field>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={!!errors.startDate}>
            <FieldLabel htmlFor="task-start-date">
              {t('tasks.form.startDate')}{' '}
              <span className="text-muted-foreground font-normal">
                {t('common.optional')}
              </span>
            </FieldLabel>
            <Controller
              control={control}
              name="startDate"
              render={({ field }) => (
                <DatePicker
                  id="task-start-date"
                  value={field.value}
                  onChange={field.onChange}
                  placeholder={t('tasks.form.pickDate')}
                  clearLabel={t('tasks.form.clearDate')}
                  invalid={!!errors.startDate}
                />
              )}
            />
            <FieldError>{errorText(errors.startDate?.message)}</FieldError>
          </Field>

          <Field data-invalid={!!errors.dueDate}>
            <FieldLabel htmlFor="task-due-date">
              {t('tasks.form.dueDate')}
            </FieldLabel>
            <Controller
              control={control}
              name="dueDate"
              render={({ field }) => (
                <DatePicker
                  id="task-due-date"
                  value={field.value}
                  onChange={field.onChange}
                  placeholder={t('tasks.form.pickDate')}
                  invalid={!!errors.dueDate}
                />
              )}
            />
            <FieldError>{errorText(errors.dueDate?.message)}</FieldError>
          </Field>

          <Field>
            <FieldLabel htmlFor="task-due-time">
              {t('tasks.form.dueTime')}{' '}
              <span className="text-muted-foreground font-normal">
                {t('common.optional')}
              </span>
            </FieldLabel>
            <Input
              id="task-due-time"
              type="time"
              {...register('dueTime')}
              className="h-11"
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="task-due-soon">
              {t('tasks.form.dueSoon')}
            </FieldLabel>
            <Controller
              control={control}
              name="dueSoonHours"
              render={({ field }) => (
                <Select
                  name={field.name}
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger
                    id="task-due-soon"
                    className="w-full data-[size=default]:h-11"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent position="popper">
                    <SelectItem value="default" className="py-2">
                      {t('tasks.dueSoon.default', {
                        label: t(`tasks.dueSoon.${defaultDueSoonHours}`),
                      })}
                    </SelectItem>
                    {dueSoonHourOptions.map((hours) => (
                      <SelectItem
                        key={hours}
                        value={String(hours)}
                        className="py-2"
                      >
                        {t(`tasks.dueSoon.${hours}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </Field>
        </div>

        <Field>
          <FieldLabel htmlFor="task-recurrence">
            {t('tasks.form.recurrence')}
          </FieldLabel>
          <Controller
            control={control}
            name="recurrence"
            render={({ field }) => (
              <Select
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger
                  id="task-recurrence"
                  className="w-full data-[size=default]:h-11"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent position="popper">
                  {taskRecurrences.map((option) => (
                    <SelectItem key={option} value={option} className="py-2">
                      {t(`tasks.recurrence.${option}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>

        {recurrence === 'weekdays' && (
          <FieldSet
            data-invalid={!!errors.recurrenceDays}
            className="animate-rise gap-3"
          >
            <FieldLegend variant="label">
              {t('tasks.form.weekdays')}
            </FieldLegend>
            <Controller
              control={control}
              name="recurrenceDays"
              render={({ field }) => (
                <WeekdayPicker
                  value={field.value}
                  onChange={field.onChange}
                  invalid={!!errors.recurrenceDays}
                />
              )}
            />
            <FieldError>{errorText(errors.recurrenceDays?.message)}</FieldError>
          </FieldSet>
        )}

        <FieldSet className="gap-3">
          <FieldLegend variant="label">{t('tasks.form.status')}</FieldLegend>
          <StatusPicker registration={register('status')} />
        </FieldSet>

        <Field>
          <FieldLabel htmlFor="task-notes">
            {t('tasks.form.notes')}{' '}
            <span className="text-muted-foreground font-normal">
              {t('common.optional')}
            </span>
          </FieldLabel>
          <Textarea
            id="task-notes"
            {...register('notes')}
            maxLength={1000}
            rows={3}
          />
        </Field>
      </FieldGroup>

      <FormError message={hasSaveError ? t('tasks.form.saveError') : null} />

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
          {task ? t('common.save') : t('tasks.form.create')}
        </Button>
      </DialogFooter>
    </form>
  )
}
