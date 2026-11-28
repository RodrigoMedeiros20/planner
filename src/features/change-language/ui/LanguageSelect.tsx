import { useTranslation } from 'react-i18next'
import { cn } from 'cn'
import { supportedLanguages, type Language } from '@/shared/config/i18n'
import { Label } from '@/shared/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select'

type LanguageSelectProps = {
  compact?: boolean
}

const languageNames: Record<Language, string> = {
  'pt-BR': 'Português',
  en: 'English',
}

export function LanguageSelect({ compact = false }: LanguageSelectProps) {
  const { t, i18n } = useTranslation()

  return (
    <div className={cn('flex flex-col gap-2', compact ? 'w-44' : 'max-w-xs')}>
      <Label htmlFor="language" className={cn(compact && 'sr-only')}>
        {t('settings.language')}
      </Label>
      <Select
        value={i18n.language}
        onValueChange={(value) => i18n.changeLanguage(value)}
      >
        <SelectTrigger
          id="language"
          className="bg-card w-full px-3 data-[size=default]:h-11"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper">
          {supportedLanguages.map((language) => (
            <SelectItem key={language} value={language} className="py-2">
              {languageNames[language]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
