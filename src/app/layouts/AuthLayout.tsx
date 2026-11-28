import { useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import {
  LanguageSelect,
  useAnimateOnLanguageChange,
} from '@/features/change-language'
import { ThemeToggle, useTheme } from '@/features/toggle-theme'
import { Logo } from '@/shared/ui/logo'

export function AuthLayout() {
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const contentRef = useRef<HTMLDivElement>(null)

  useAnimateOnLanguageChange(contentRef)

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Logo />
        <div className="w-44">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center gap-6 px-5 pt-6 pb-16 sm:justify-center sm:pt-0">
        <div
          key={location.pathname}
          ref={contentRef}
          className="animate-rise w-full max-w-sm"
        >
          <Outlet />
        </div>
        <LanguageSelect compact />
      </main>
    </div>
  )
}
