import { screen, waitFor } from '@testing-library/react'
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

describe('due soon default', () => {
  const label = 'Perto de vencer quando faltar'

  it('saves the period chosen by the user', async () => {
    const user = userEvent.setup()
    renderApp('/settings')

    const select = await screen.findByRole('combobox', { name: label })
    await waitFor(() => expect(select).toBeEnabled())
    expect(select).toHaveTextContent('1 dia')

    await user.click(select)
    await user.click(await screen.findByRole('option', { name: '2 dias' }))

    expect(select).toHaveTextContent('2 dias')
    await waitFor(() =>
      expect(db.user_settings[0]).toMatchObject({ due_soon_hours: 48 }),
    )
  })

  it('goes back to the saved period when it cannot save', async () => {
    const user = userEvent.setup()
    renderApp('/settings')

    const select = await screen.findByRole('combobox', { name: label })
    await waitFor(() => expect(select).toBeEnabled())
    db.errors.user_settings = { message: 'network error' }

    await user.click(select)
    await user.click(await screen.findByRole('option', { name: '2 dias' }))

    expect(
      await screen.findByText(
        'Não foi possível salvar a preferência. Tente de novo.',
      ),
    ).toBeInTheDocument()
    expect(select).toHaveTextContent('1 dia')
  })
})
