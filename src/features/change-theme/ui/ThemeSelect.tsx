import { Monitor, Moon, Sun } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { FieldDescription, FieldLegend, FieldSet } from '@/shared/ui/field'
import { SegmentedOption } from '@/shared/ui/segmented-option'
import { themePreferences } from '../model/themeStore'
import { useTheme } from '../model/useTheme'

const icons = { light: Sun, dark: Moon, system: Monitor }

export function ThemeSelect() {
  const { t } = useTranslation()
  const { preference, setPreference } = useTheme()

  return (
    <FieldSet className="gap-3">
      <FieldLegend variant="label">{t('settings.theme.label')}</FieldLegend>
      <div className="grid grid-cols-3 gap-2">
        {themePreferences.map((option) => {
          const Icon = icons[option]

          return (
            <SegmentedOption
              key={option}
              name="theme"
              value={option}
              checked={preference === option}
              onChange={() => setPreference(option)}
            >
              <Icon aria-hidden="true" />
              {t(`settings.theme.${option}`)}
            </SegmentedOption>
          )
        })}
      </div>
      <FieldDescription>{t('settings.theme.systemHint')}</FieldDescription>
    </FieldSet>
  )
}
