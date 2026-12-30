import { useTranslation } from 'react-i18next'
import { SignOutButton } from '@/features/auth'
import { LanguageSelect } from '@/features/change-language'
import { DueSoonDefaultSelect } from '@/features/change-due-soon-default'
import { ThemeSelect } from '@/features/change-theme'
import { SettingsSection } from './SettingsSection'

export function SettingsPage() {
  const { t } = useTranslation()

  return (
    <div className="flex max-w-xl flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">
          {t('settings.title')}
        </h1>
        <p className="text-muted-foreground">{t('settings.description')}</p>
      </div>

      <SettingsSection title={t('settings.sections.appearance')}>
        <ThemeSelect />
        <LanguageSelect />
      </SettingsSection>

      <SettingsSection title={t('settings.sections.tasks')}>
        <DueSoonDefaultSelect />
      </SettingsSection>

      <div className="md:hidden">
        <SignOutButton />
      </div>
    </div>
  )
}
