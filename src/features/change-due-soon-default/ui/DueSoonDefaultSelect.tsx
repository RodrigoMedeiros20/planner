import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import {
  DEFAULT_DUE_SOON_HOURS,
  dueSoonHourOptions,
  isDueSoonHours,
} from '@/entities/task'
import {
  useGetUserSettingsQuery,
  useUpdateUserSettingsMutation,
} from '@/entities/user-settings'
import { Field, FieldDescription, FieldLabel } from '@/shared/ui/field'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select'

export function DueSoonDefaultSelect() {
  const { t } = useTranslation()
  const { data, isLoading } = useGetUserSettingsQuery()
  const [updateUserSettings] = useUpdateUserSettingsMutation()

  const saved = data?.dueSoonHours
  const value = isDueSoonHours(saved) ? saved : DEFAULT_DUE_SOON_HOURS

  async function change(next: string) {
    const hours = dueSoonHourOptions.find((option) => String(option) === next)
    if (!hours) return

    try {
      await updateUserSettings({ dueSoonHours: hours }).unwrap()
    } catch {
      toast.error(t('settings.dueSoon.saveError'))
    }
  }

  return (
    <Field>
      <FieldLabel htmlFor="due-soon-default">
        {t('settings.dueSoon.label')}
      </FieldLabel>
      <Select value={String(value)} onValueChange={change} disabled={isLoading}>
        <SelectTrigger
          id="due-soon-default"
          className="bg-card w-full max-w-xs px-3 data-[size=default]:h-11"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper">
          {dueSoonHourOptions.map((hours) => (
            <SelectItem key={hours} value={String(hours)} className="py-2">
              {t(`tasks.dueSoon.${hours}`)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldDescription>{t('settings.dueSoon.hint')}</FieldDescription>
    </Field>
  )
}
