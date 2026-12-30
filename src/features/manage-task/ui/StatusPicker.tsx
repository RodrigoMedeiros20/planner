import type { UseFormRegisterReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { taskStatuses } from '@/entities/task'
import { SegmentedOption } from '@/shared/ui/segmented-option'

type StatusPickerProps = {
  registration: UseFormRegisterReturn<'status'>
}

export function StatusPicker({ registration }: StatusPickerProps) {
  const { t } = useTranslation()

  return (
    <div className="grid grid-cols-3 gap-2">
      {taskStatuses.map((status) => (
        <SegmentedOption key={status} value={status} {...registration}>
          {t(`tasks.status.${status}`)}
        </SegmentedOption>
      ))}
    </div>
  )
}
