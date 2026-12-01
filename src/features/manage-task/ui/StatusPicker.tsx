import type { UseFormRegisterReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { taskStatuses } from '@/entities/task'

type StatusPickerProps = {
  registration: UseFormRegisterReturn<'status'>
}

export function StatusPicker({ registration }: StatusPickerProps) {
  const { t } = useTranslation()

  return (
    <div className="grid grid-cols-3 gap-2">
      {taskStatuses.map((status) => (
        <label key={status} className="cursor-pointer">
          <input
            type="radio"
            value={status}
            {...registration}
            className="peer sr-only"
          />
          <span className="border-input peer-checked:border-primary peer-checked:bg-accent peer-checked:text-accent-foreground peer-focus-visible:ring-ring/50 flex h-11 items-center justify-center rounded-lg border px-2 text-sm font-semibold transition-colors duration-200 peer-focus-visible:ring-3">
            {t(`tasks.status.${status}`)}
          </span>
        </label>
      ))}
    </div>
  )
}
