import { useTranslation } from 'react-i18next'
import type { HomeSummary } from '../model/groupHomeTasks'

const cards: Array<{ key: keyof HomeSummary; dot: string }> = [
  { key: 'overdue', dot: 'bg-late' },
  { key: 'today', dot: 'bg-today' },
  { key: 'soon', dot: 'bg-soon' },
  { key: 'doneToday', dot: 'bg-ok' },
]

type SummaryCardsProps = {
  summary: HomeSummary
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  const { t } = useTranslation()

  return (
    <section
      aria-label={t('home.summary.label')}
      className="grid grid-cols-2 gap-3 sm:grid-cols-4"
    >
      {cards.map(({ key, dot }, index) => (
        <div
          key={key}
          style={{ animationDelay: `${index * 40}ms` }}
          className="bg-card border-border animate-rise flex flex-col gap-2 rounded-[16px] border p-4 transition-colors duration-300"
        >
          <span className="text-muted-foreground flex items-center gap-2 text-sm">
            <span aria-hidden="true" className={`${dot} size-2 rounded-full`} />
            {t(`home.summary.${key}`)}
          </span>
          <span className="text-2xl font-bold">{summary[key]}</span>
        </div>
      ))}
    </section>
  )
}
