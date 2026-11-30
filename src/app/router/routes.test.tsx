import type { AuthError, Session } from '@supabase/supabase-js'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { supabase } from '@/shared/api/supabase'
import { i18n } from '@/shared/config/i18n'
import { AppProviders } from '../providers/AppProviders'
import { routes } from './routes'

const db = vi.hoisted(() => ({
  session: null as Session | null,
  boards: [] as Array<{ id: string; name: string; color: string }>,
  boardsError: null as { message: string } | null,
}))

vi.mock('@/shared/api/supabase', () => ({
  supabase: {
    auth: {
      onAuthStateChange: vi.fn((callback) => {
        callback('INITIAL_SESSION', db.session)
        return { data: { subscription: { unsubscribe: vi.fn() } } }
      }),
      signInWithPassword: vi.fn(),
      signUp: vi.fn(),
      signOut: vi.fn(),
    },
    from: vi.fn(() => ({
      select: () => ({
        order: async () => ({ data: db.boards, error: db.boardsError }),
      }),
      insert: (values: { name: string; color: string }) => ({
        select: () => ({
          single: async () => {
            const board = { id: `b${db.boards.length + 1}`, ...values }
            db.boards = [...db.boards, board]
            return { data: board, error: null }
          },
        }),
      }),
      update: (changes: { name: string; color: string }) => ({
        eq: (_column: string, id: string) => ({
          select: () => ({
            single: async () => {
              db.boards = db.boards.map((board) =>
                board.id === id ? { ...board, ...changes } : board,
              )
              return {
                data: db.boards.find((board) => board.id === id),
                error: null,
              }
            },
          }),
        }),
      }),
      delete: () => ({
        eq: async (_column: string, id: string) => {
          db.boards = db.boards.filter((board) => board.id !== id)
          return { error: null }
        },
      }),
    })),
  },
}))

const fakeSession = {
  user: { id: 'user-1', email: 'rodrigo@example.com' },
} as Session

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>,
  )
}

afterEach(async () => {
  await i18n.changeLanguage('pt-BR')
  document.documentElement.classList.remove('dark')
  localStorage.clear()
  vi.clearAllMocks()
  db.boards = []
  db.boardsError = null
})

describe('when signed out', () => {
  beforeEach(() => {
    db.session = null
  })

  it('redirects private pages to the sign in page', async () => {
    renderAt('/boards')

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
    renderAt('/sign-in')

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
    renderAt('/sign-in')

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
    renderAt('/sign-in')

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
    renderAt('/')

    expect(
      await screen.findByRole('heading', { name: 'Início' }),
    ).toBeInTheDocument()
  })

  it('lists the boards loaded from Supabase', async () => {
    db.boards = [
      { id: 'b1', name: 'Estudos', color: 'sky' },
      { id: 'b2', name: 'Criação de conteúdo', color: 'lilac' },
    ]
    renderAt('/boards')

    expect(
      await screen.findByRole('heading', { name: 'Estudos' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Criação de conteúdo' }),
    ).toBeInTheDocument()
    expect(supabase.from).toHaveBeenCalledWith('boards')
  })

  it('shows an empty state when there are no boards', async () => {
    renderAt('/boards')

    expect(await screen.findByText('Nenhum quadro ainda')).toBeInTheDocument()
  })

  it('creates a board with the chosen color', async () => {
    const user = userEvent.setup()
    renderAt('/boards')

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
    renderAt('/boards')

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
    renderAt('/boards')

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
    renderAt('/boards')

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

  it('shows an error and lets the user try again', async () => {
    db.boardsError = { message: 'network error' }
    const user = userEvent.setup()
    renderAt('/boards')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Não foi possível carregar seus quadros.',
    )

    db.boardsError = null
    db.boards = [{ id: 'b1', name: 'Estudos', color: 'sky' }]
    await user.click(screen.getByRole('button', { name: 'Tentar de novo' }))

    expect(
      await screen.findByRole('heading', { name: 'Estudos' }),
    ).toBeInTheDocument()
  })

  it('sends the user away from the sign in page', async () => {
    renderAt('/sign-in')

    expect(
      await screen.findByRole('heading', { name: 'Início' }),
    ).toBeInTheDocument()
  })

  it('navigates to the boards page from the menu', async () => {
    const user = userEvent.setup()
    renderAt('/')

    const [boardsLink] = await screen.findAllByRole('link', { name: 'Quadros' })
    await user.click(boardsLink)

    expect(screen.getByRole('heading', { name: 'Quadros' })).toBeInTheDocument()
  })

  it('toggles the theme and remembers the choice', async () => {
    const user = userEvent.setup()
    renderAt('/')

    await user.click(
      await screen.findByRole('button', { name: /modo escuro/i }),
    )

    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('planner:theme')).toBe('dark')
  })

  it('switches the language to English and remembers it', async () => {
    const user = userEvent.setup()
    renderAt('/settings')

    await user.click(await screen.findByRole('combobox', { name: 'Idioma' }))
    await user.click(await screen.findByRole('option', { name: 'English' }))

    expect(
      screen.getByRole('heading', { name: 'Settings' }),
    ).toBeInTheDocument()
    expect(localStorage.getItem('planner:language')).toBe('en')
    expect(document.documentElement.lang).toBe('en')
  })
})
