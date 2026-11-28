import { NavLink } from 'react-router'
import { SignOutButton } from '@/features/auth'
import { Logo } from '@/shared/ui/logo'
import { ThemeToggle, type Theme } from '@/features/toggle-theme'
import { navItems } from '@/shared/config/navigation'
import { useTranslation } from 'react-i18next'

type SidebarProps = {
  theme: Theme
  onToggleTheme: () => void
}

export function Sidebar({ theme, onToggleTheme }: SidebarProps) {
  const { t } = useTranslation()

  return (
    <aside className="border-border bg-card sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-7 border-r px-4 py-7 transition-colors duration-300 md:flex">
      <div className="px-2.5">
        <Logo />
      </div>

      <nav aria-label={t('nav.label')} className="flex flex-col gap-1">
        {navItems.map(({ to, labelKey, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm transition-colors ${
                isActive
                  ? 'bg-accent text-accent-foreground font-semibold'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground font-medium'
              }`
            }
          >
            <Icon className="size-[18px]" aria-hidden="true" />
            {t(`nav.${labelKey}`)}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-1">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        <SignOutButton />
      </div>
    </aside>
  )
}
