import { useSyncExternalStore } from 'react'
import {
  getTheme,
  getThemePreference,
  setThemePreference,
  subscribeToTheme,
} from './themeStore'

export function useTheme() {
  const preference = useSyncExternalStore(subscribeToTheme, getThemePreference)
  const theme = useSyncExternalStore(subscribeToTheme, getTheme)

  function toggleTheme() {
    setThemePreference(theme === 'dark' ? 'light' : 'dark')
  }

  return {
    theme,
    preference,
    setPreference: setThemePreference,
    toggleTheme,
  }
}
