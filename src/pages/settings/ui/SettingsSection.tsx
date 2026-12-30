import { useId, type ReactNode } from 'react'

type SettingsSectionProps = {
  title: string
  children: ReactNode
}

export function SettingsSection({ title, children }: SettingsSectionProps) {
  const headingId = useId()

  return (
    <section
      aria-labelledby={headingId}
      className="bg-card border-border animate-rise flex flex-col gap-6 rounded-[18px] border p-5 transition-colors duration-300 sm:p-6"
    >
      <h2 id={headingId} className="text-base font-bold">
        {title}
      </h2>
      {children}
    </section>
  )
}
