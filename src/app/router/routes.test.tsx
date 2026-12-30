import type { AuthError } from '@supabase/supabase-js'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { supabase } from '@/shared/api/supabase'
import { i18n } from '@/shared/config/i18n'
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

afterEach(async () => {
  await i18n.changeLanguage('pt-BR')
  document.documentElement.classList.remove('dark')
  localStorage.clear()
  vi.clearAllMocks()
  resetDatabase(db)
})

describe('when signed out', () => {
  beforeEach(() => {
    db.session = null
  })

  it('redirects private pages to the sign in page', async () => {
    renderApp('/boards')

    expect(
      await screen.findByRole('heading', { name: 'Entrar' }),
    ).toBeInTheDocument()
  })

  it('shows an error when the credentials are wrong', async () => {
    vi.mocked(supabase.auth.signInWithPassword).mockResolvedValue({
      data: { user: null, session: null },
      error: { code: 'invalid_credentials' } as AuthError,
    })
    const user = userEvent.setup()
    renderApp('/sign-in')

    await user.type(await screen.findByLabelText('E-mail'), 'a@b.com')
    await user.type(screen.getByLabelText('Senha'), 'wrong-password')
    await user.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'E-mail ou senha incorretos.',
    )
    expect(supabase.auth.signInWithPassword).toHaveBeenCalledWith({
      email: 'a@b.com',
      password: 'wrong-password',
    })
  })

  it('lets the user show and hide the password', async () => {
    const user = userEvent.setup()
    renderApp('/sign-in')

    const password = await screen.findByLabelText('Senha')
    const toggle = screen.getByRole('button', { name: 'Mostrar senha' })

    expect(password).toHaveAttribute('type', 'password')

    await user.click(toggle)
    expect(password).toHaveAttribute('type', 'text')
    expect(toggle).toHaveAttribute('aria-pressed', 'true')

    await user.click(toggle)
    expect(password).toHaveAttribute('type', 'password')
  })

  it('switches the language on the sign in page', async () => {
    const user = userEvent.setup()
    renderApp('/sign-in')

    await user.click(await screen.findByRole('combobox', { name: 'Idioma' }))
    await user.click(await screen.findByRole('option', { name: 'English' }))

    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument()
  })
})

describe('when signed in', () => {
  beforeEach(() => {
    db.session = fakeSession
  })

  it('shows the home page by default', async () => {
    renderApp('/')

    expect(
      await screen.findByRole('heading', { name: /rodrigo/i }),
    ).toBeInTheDocument()
  })

  it('lists the boards loaded from Supabase', async () => {
    db.boards = [
      { id: 'b1', name: 'Estudos', color: 'sky' },
      { id: 'b2', name: 'Criação de conteúdo', color: 'lilac' },
    ]
    renderApp('/boards')

    expect(
      await screen.findByRole('heading', { name: 'Estudos' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Criação de conteúdo' }),
    ).toBeInTheDocument()
    expect(supabase.from).toHaveBeenCalledWith('boards')
  })

  it('shows an empty state when there are no boards', async () => {
    renderApp('/boards')

    expect(await screen.findByText('Nenhum quadro ainda')).toBeInTheDocument()
  })

  it('creates a board with the chosen color', async () => {
    const user = userEvent.setup()
    renderApp('/boards')

    await user.click(await screen.findByRole('button', { name: 'Novo quadro' }))
    const dialog = await screen.findByRole('dialog', { name: 'Novo quadro' })
    await user.type(within(dialog).getByLabelText('Nome'), 'Estudos')
    await user.click(within(dialog).getByRole('radio', { name: 'Azul' }))
    await user.click(
      within(dialog).getByRole('button', { name: 'Criar quadro' }),
    )

    expect(
      await screen.findByRole('heading', { name: 'Estudos' }),
    ).toBeInTheDocument()
    expect(db.boards).toEqual([{ id: 'b1', name: 'Estudos', color: 'sky' }])
    expect(
      await screen.findByText('Quadro "Estudos" criado.'),
    ).toBeInTheDocument()
    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    )
  })

  it('does not create a board with a blank name', async () => {
    const user = userEvent.setup()
    renderApp('/boards')

    await user.click(await screen.findByRole('button', { name: 'Novo quadro' }))
    const dialog = await screen.findByRole('dialog')
    await user.type(within(dialog).getByLabelText('Nome'), '   ')
    await user.click(
      within(dialog).getByRole('button', { name: 'Criar quadro' }),
    )

    expect(within(dialog).getByRole('alert')).toHaveTextContent(
      'Dê um nome ao quadro.',
    )
    expect(db.boards).toEqual([])
  })

  it('edits a board from its actions menu', async () => {
    db.boards = [{ id: 'b1', name: 'Estudos', color: 'sky' }]
    const user = userEvent.setup()
    renderApp('/boards')

    await user.click(
      await screen.findByRole('button', { name: 'Ações do quadro Estudos' }),
    )
    await user.click(await screen.findByRole('menuitem', { name: 'Editar' }))
    const dialog = await screen.findByRole('dialog', { name: 'Editar quadro' })
    const nameInput = within(dialog).getByLabelText('Nome')
    await user.clear(nameInput)
    await user.type(nameInput, 'Faculdade')
    await user.click(within(dialog).getByRole('button', { name: 'Salvar' }))

    expect(
      await screen.findByRole('heading', { name: 'Faculdade' }),
    ).toBeInTheDocument()
    expect(db.boards[0]).toMatchObject({ name: 'Faculdade', color: 'sky' })
    expect(
      await screen.findByText('Quadro "Faculdade" atualizado.'),
    ).toBeInTheDocument()
  })

  it('deletes a board after confirmation', async () => {
    db.boards = [{ id: 'b1', name: 'Estudos', color: 'sky' }]
    const user = userEvent.setup()
    renderApp('/boards')

    await user.click(
      await screen.findByRole('button', { name: 'Ações do quadro Estudos' }),
    )
    await user.click(await screen.findByRole('menuitem', { name: 'Excluir' }))
    const dialog = await screen.findByRole('alertdialog')
    await user.click(
      within(dialog).getByRole('button', { name: 'Excluir quadro' }),
    )

    expect(await screen.findByText('Nenhum quadro ainda')).toBeInTheDocument()
    expect(db.boards).toEqual([])
    expect(
      await screen.findByText('Quadro "Estudos" excluído.'),
    ).toBeInTheDocument()
  })

  it('keeps the form open with an error when a board cannot be saved', async () => {
    const user = userEvent.setup()
    renderApp('/boards')

    await user.click(await screen.findByRole('button', { name: 'Novo quadro' }))
    await user.type(screen.getByLabelText('Nome'), 'Estudos')
    db.errors.boards = { message: 'network error' }
    await user.click(screen.getByRole('button', { name: 'Criar quadro' }))

    const dialog = screen.getByRole('dialog')
    expect(await within(dialog).findByRole('alert')).toHaveTextContent(
      'Não foi possível salvar o quadro.',
    )
    expect(screen.getByLabelText('Nome')).toHaveValue('Estudos')
  })

  it('shows an error when a board cannot be deleted', async () => {
    db.boards = [{ id: 'b1', name: 'Estudos', color: 'sky' }]
    const user = userEvent.setup()
    renderApp('/boards')

    await user.click(
      await screen.findByRole('button', { name: 'Ações do quadro Estudos' }),
    )
    await user.click(await screen.findByRole('menuitem', { name: 'Excluir' }))
    db.errors.boards = { message: 'network error' }
    await user.click(
      await screen.findByRole('button', { name: 'Excluir quadro' }),
    )

    const dialog = screen.getByRole('alertdialog')
    expect(await within(dialog).findByRole('alert')).toHaveTextContent(
      'Não foi possível excluir o quadro.',
    )
    expect(db.boards).toHaveLength(1)
  })

  it('shows an error and lets the user try again', async () => {
    db.errors.boards = { message: 'network error' }
    const user = userEvent.setup()
    renderApp('/boards')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Não foi possível carregar seus quadros.',
    )

    db.errors.boards = undefined
    db.boards = [{ id: 'b1', name: 'Estudos', color: 'sky' }]
    await user.click(screen.getByRole('button', { name: 'Tentar de novo' }))

    expect(
      await screen.findByRole('heading', { name: 'Estudos' }),
    ).toBeInTheDocument()
  })

  it('sends the user away from the sign in page', async () => {
    renderApp('/sign-in')

    expect(
      await screen.findByRole('heading', { name: /rodrigo/i }),
    ).toBeInTheDocument()
  })

  it('navigates to the boards page from the menu', async () => {
    const user = userEvent.setup()
    renderApp('/')

    const [boardsLink] = await screen.findAllByRole('link', { name: 'Quadros' })
    await user.click(boardsLink)

    expect(screen.getByRole('heading', { name: 'Quadros' })).toBeInTheDocument()
  })

  it('toggles the theme and remembers the choice', async () => {
    const user = userEvent.setup()
    renderApp('/')

    await user.click(
      await screen.findByRole('button', { name: /modo escuro/i }),
    )

    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('planner:theme')).toBe('dark')
  })

  it('switches the language to English and remembers it', async () => {
    const user = userEvent.setup()
    renderApp('/settings')

    await user.click(await screen.findByRole('combobox', { name: 'Idioma' }))
    await user.click(await screen.findByRole('option', { name: 'English' }))

    expect(
      screen.getByRole('heading', { name: 'Settings' }),
    ).toBeInTheDocument()
    expect(localStorage.getItem('planner:language')).toBe('en')
    expect(document.documentElement.lang).toBe('en')
  })
})
