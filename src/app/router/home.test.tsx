import type { Session } from '@supabase/supabase-js'
import { screen, waitFor, within } from '@testing-library/react'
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

const sessionWithName = {
  ...fakeSession,
  user: { ...fakeSession.user, user_metadata: { name: 'Rodrigo' } },
} as Session

function task(id: string, title: string, overrides = {}) {
  return {
    id,
    board_id: 'b1',
    title,
    status: 'todo',
    start_date: null,
    due_date: '2026-12-01',
    due_time: null,
    due_soon_hours: null,
    recurrence: 'none',
    recurrence_days: null,
    notes: null,
    completed_at: null,
    ...overrides,
  }
}

beforeEach(() => {
  // Tuesday, December 1st 2026, 10:00
  vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 1, 10, 0) })
  db.session = sessionWithName
  db.boards = [{ id: 'b1', name: 'Estudos', color: 'sky' }]
})

afterEach(() => {
  vi.useRealTimers()
  vi.clearAllMocks()
  resetDatabase(db)
})

describe('home page', () => {
  it('greets the user with the date of today', async () => {
    renderApp('/')

    expect(
      await screen.findByRole('heading', { name: 'Bom dia, Rodrigo' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Terça-feira, 1 de dezembro')).toBeInTheDocument()
  })

  it('summarizes the day and lists tasks by section', async () => {
    db.tasks = [
      task('t1', 'Revisar roteiro', { due_date: '2026-11-30' }),
      task('t2', 'Postar vídeo 1'),
      task('t3', 'Postar vídeo 2', {
        status: 'done',
        completed_at: '2026-12-01T12:00:00Z',
      }),
      task('t4', 'Estudar Redux', { due_date: '2026-12-02' }),
    ]
    renderApp('/')

    const summary = await screen.findByRole('region', {
      name: 'Resumo do dia',
    })
    expect(summary).toHaveTextContent('Atrasadas1')
    expect(summary).toHaveTextContent('Para hoje1')
    expect(summary).toHaveTextContent('Perto de vencer1')
    expect(summary).toHaveTextContent('Concluídas hoje1')

    const overdue = screen
      .getByRole('heading', { name: 'Atrasadas' })
      .closest('section')!
    const today = screen
      .getByRole('heading', { name: 'Hoje' })
      .closest('section')!
    const upcoming = screen
      .getByRole('heading', { name: 'Próximos dias' })
      .closest('section')!

    expect(within(overdue).getByText('Revisar roteiro')).toBeInTheDocument()
    expect(within(today).getByText('Postar vídeo 1')).toBeInTheDocument()
    expect(within(today).getByText('Postar vídeo 2')).toBeInTheDocument()
    expect(within(upcoming).getByText('Estudar Redux')).toBeInTheDocument()
    expect(within(upcoming).getByText('Estudos')).toBeInTheDocument()
  })

  it('marks a task as done right from the list', async () => {
    db.tasks = [task('t2', 'Postar vídeo 1')]
    const user = userEvent.setup()
    renderApp('/')

    const checkbox = await screen.findByRole('checkbox', {
      name: 'Concluir "Postar vídeo 1"',
    })
    await user.click(checkbox)

    await waitFor(() => expect(checkbox).toBeChecked())
    expect(db.tasks[0]).toMatchObject({ status: 'done' })
  })

  it('undoes the check when the task cannot be saved', async () => {
    db.tasks = [task('t2', 'Postar vídeo 1')]
    const user = userEvent.setup()
    renderApp('/')
    const checkbox = await screen.findByRole('checkbox', {
      name: 'Concluir "Postar vídeo 1"',
    })
    db.errors.tasks = { message: 'network error' }

    await user.click(checkbox)

    expect(
      await screen.findByText(
        'Não foi possível atualizar a tarefa. Tente de novo.',
      ),
    ).toBeInTheDocument()
    expect(checkbox).not.toBeChecked()
  })

  it('asks for a board first when there are none', async () => {
    db.boards = []
    renderApp('/')

    expect(
      await screen.findByText('Comece criando um quadro'),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Nova tarefa' }),
    ).not.toBeInTheDocument()
  })

  it('celebrates when there is nothing to do', async () => {
    renderApp('/')

    expect(await screen.findByText('Tudo em dia!')).toBeInTheDocument()
  })

  it('uses the due soon period chosen in settings', async () => {
    db.user_settings = [{ user_id: 'user-1', due_soon_hours: 48 }]
    db.tasks = [task('t5', 'Entregar projeto', { due_date: '2026-12-03' })]
    renderApp('/')

    const summary = await screen.findByRole('region', {
      name: 'Resumo do dia',
    })
    await waitFor(() => expect(summary).toHaveTextContent('Perto de vencer1'))
  })
})
