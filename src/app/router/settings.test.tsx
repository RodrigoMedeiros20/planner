import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  fakeSession,
  resetDatabase,
  type FakeDatabase,
} from '@/shared/lib/test/fakeSupabase'
import { renderApp } from '../test/renderApp'

const db = vi.hoisted((): FakeDatabase => ({
  session: null,
  boards: [],
  tasks: [],
  user_settings: [],
  errors: {},
}))

vi.mock('@/shared/api/supabase', async () => {
  const { createFakeSupabase } = await import('@/shared/lib/test/fakeSupabase')
  return { supabase: createFakeSupabase(db) }
})

beforeEach(() => {
  db.session = fakeSession
})

afterEach(() => {
  document.documentElement.classList.remove('dark')
  localStorage.clear()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
  resetDatabase(db)
})

describe('settings page', () => {
  it('switches to the dark theme everywhere and remembers it', async () => {
    const user = userEvent.setup()
    renderApp('/settings')

    await user.click(await screen.findByRole('radio', { name: 'Escuro' }))

    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('planner:theme')).toBe('dark')
    expect(
      screen.getByRole('button', { name: 'Modo claro' }),
    ).toBeInTheDocument()
  })

  it('follows the device when the theme is set to system', async () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: true, addEventListener: vi.fn() })),
    )
    const user = userEvent.setup()
    renderApp('/settings')

    await user.click(await screen.findByRole('radio', { name: 'Claro' }))
    expect(document.documentElement).not.toHaveClass('dark')

    const system = screen.getByRole('radio', { name: 'Sistema' })
    await user.click(system)

    expect(system).toBeChecked()
    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('planner:theme')).toBeNull()
  })
})
