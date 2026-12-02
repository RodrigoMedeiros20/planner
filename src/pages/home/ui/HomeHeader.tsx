import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { capitalize } from '@/shared/lib/capitalize'

type HomeHeaderProps = {
  name: string
  now: Date
  action?: ReactNode
}

function getGreetingPeriod(now: Date) {
  const hour = now.getHours()
  if (hour >= 5 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 18) return 'afternoon'
  return 'evening'
}

export function HomeHeader({ name, now, action }: HomeHeaderProps) {
  const { t, i18n } = useTranslation()
  const today = new Intl.DateTimeFormat(i18n.language, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(now)

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-1">
        <span className="text-muted-foreground text-sm">
          {capitalize(today, i18n.language)}
        </span>
        <h1 className="text-3xl font-bold tracking-tight">
          {t(`home.greeting.${getGreetingPeriod(now)}`, { name })}
        </h1>
      </div>
      {action}
    </header>
  )
}
