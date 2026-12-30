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

const studies = { id: 'b1', name: 'Estudos', color: 'sky' }

const reduxTask = {
  id: 't1',
  board_id: 'b1',
  title: 'Estudar Redux Toolkit',
  status: 'todo',
  start_date: null,
  due_date: '2026-12-03',
  due_time: null,
  due_soon_hours: null,
  recurrence: 'none',
  recurrence_days: null,
  notes: null,
}

async function pickDate(dialog: HTMLElement, label: string, day: RegExp) {
  const user = userEvent.setup()
  await user.click(within(dialog).getByLabelText(label))
  await user.click(await screen.findByRole('button', { name: day }))
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 1) })
  db.session = fakeSession
  db.boards = [studies]
})

afterEach(() => {
  vi.useRealTimers()
  vi.clearAllMocks()
  resetDatabase(db)
})

describe('board page', () => {
  it('opens a board from the boards list and shows its tasks', async () => {
    db.tasks = [reduxTask, { ...reduxTask, id: 't2', board_id: 'other' }]
    const user = userEvent.setup()
    renderApp('/boards')

    await user.click(await screen.findByRole('link', { name: 'Estudos' }))

    expect(
      await screen.findByRole('heading', { name: 'Estudar Redux Toolkit' }),
    ).toBeInTheDocument()
    expect(screen.getByText('1 tarefa · nenhuma concluída')).toBeInTheDocument()
  })

  it('highlights tasks by how close their deadline is', async () => {
    db.tasks = [
      {
        ...reduxTask,
        id: 't1',
        title: 'Revisar roteiro',
        due_date: '2026-11-30',
      },
      {
        ...reduxTask,
        id: 't2',
        title: 'Postar vídeo 1',
        due_date: '2026-12-01',
      },
      {
        ...reduxTask,
        id: 't3',
        title: 'Postar vídeo 2',
        due_date: '2026-12-02',
      },
      {
        ...reduxTask,
        id: 't4',
        title: 'Estudar Redux',
        due_date: '2026-12-20',
      },
    ]
    renderApp('/boards/b1')

    const rowOf = async (title: string) =>
      (await screen.findByRole('heading', { name: title })).closest('article')!

    expect(await rowOf('Revisar roteiro')).toHaveTextContent('Atrasada')
    expect(await rowOf('Postar vídeo 1')).toHaveTextContent('Vence hoje')
    expect(await rowOf('Postar vídeo 2')).toHaveTextContent('Perto de vencer')
    expect(await rowOf('Estudar Redux')).not.toHaveTextContent(
      /Atrasada|Vence hoje|Perto de vencer/,
    )
  })

  it('shows a message when the board does not exist', async () => {
    renderApp('/boards/missing')

    expect(
      await screen.findByRole('heading', { name: 'Quadro não encontrado' }),
    ).toBeInTheDocument()
  })
})

describe('task form', () => {
  it('creates a task in the current board', async () => {
    const user = userEvent.setup()
    renderApp('/boards/b1')

    await user.click(await screen.findByRole('button', { name: 'Nova tarefa' }))
    const dialog = await screen.findByRole('dialog', { name: 'Nova tarefa' })
    await user.type(within(dialog).getByLabelText('Título'), 'Postar vídeo 1')
    expect(within(dialog).queryByLabelText('Quadro')).not.toBeInTheDocument()
    expect(within(dialog).getByText('No quadro Estudos.')).toBeInTheDocument()
    await pickDate(dialog, 'Prazo', /, 3 de dezembro de 2026/)
    await user.type(
      within(dialog).getByLabelText('Horário (opcional)'),
      '12:00',
    )
    await user.click(within(dialog).getByRole('radio', { name: 'Fazendo' }))
    await user.click(
      within(dialog).getByRole('button', { name: 'Criar tarefa' }),
    )

    expect(
      await screen.findByRole('heading', { name: 'Postar vídeo 1' }),
    ).toBeInTheDocument()
    expect(db.tasks).toEqual([
      expect.objectContaining({
        board_id: 'b1',
        title: 'Postar vídeo 1',
        due_date: '2026-12-03',
        due_time: '12:00',
        status: 'doing',
      }),
    ])
    expect(
      await screen.findByText('Tarefa "Postar vídeo 1" criada.'),
    ).toBeInTheDocument()
  })

  it('shows what is missing before saving', async () => {
    const user = userEvent.setup()
    renderApp('/boards/b1')

    await user.click(await screen.findByRole('button', { name: 'Nova tarefa' }))
    const dialog = await screen.findByRole('dialog')
    await user.click(
      within(dialog).getByRole('button', { name: 'Criar tarefa' }),
    )

    expect(
      await within(dialog).findByText('Dê um título à tarefa.'),
    ).toBeInTheDocument()
    expect(
      within(dialog).getByText('Escolha a data do prazo.'),
    ).toBeInTheDocument()
    expect(db.tasks).toEqual([])
  })

  it('does not accept a start date after the due date', async () => {
    const user = userEvent.setup()
    renderApp('/boards/b1')

    await user.click(await screen.findByRole('button', { name: 'Nova tarefa' }))
    const dialog = await screen.findByRole('dialog')
    await user.type(within(dialog).getByLabelText('Título'), 'Revisar roteiro')
    await pickDate(dialog, 'Início (opcional)', /, 10 de dezembro de 2026/)
    await pickDate(dialog, 'Prazo', /, 3 de dezembro de 2026/)
    await user.click(
      within(dialog).getByRole('button', { name: 'Criar tarefa' }),
    )

    expect(
      await within(dialog).findByText('O início precisa ser antes do prazo.'),
    ).toBeInTheDocument()
    expect(db.tasks).toEqual([])
  })

  it('edits a task from its actions menu', async () => {
    db.tasks = [reduxTask]
    const user = userEvent.setup()
    renderApp('/boards/b1')

    await user.click(
      await screen.findByRole('button', {
        name: 'Ações da tarefa Estudar Redux Toolkit',
      }),
    )
    await user.click(await screen.findByRole('menuitem', { name: 'Editar' }))
    const dialog = await screen.findByRole('dialog', { name: 'Editar tarefa' })
    expect(within(dialog).getByLabelText('Título')).toHaveValue(
      'Estudar Redux Toolkit',
    )
    await user.click(within(dialog).getByRole('radio', { name: 'Concluída' }))
    await user.click(within(dialog).getByRole('button', { name: 'Salvar' }))

    await waitFor(() => expect(db.tasks[0]).toMatchObject({ status: 'done' }))
    expect(
      await screen.findByText('Tarefa "Estudar Redux Toolkit" atualizada.'),
    ).toBeInTheDocument()
  })
})

describe('deleting a task', () => {
  async function deleteReduxTask() {
    const user = userEvent.setup()
    renderApp('/boards/b1')

    await user.click(
      await screen.findByRole('button', {
        name: 'Ações da tarefa Estudar Redux Toolkit',
      }),
    )
    await user.click(await screen.findByRole('menuitem', { name: 'Excluir' }))

    return user
  }

  it('deletes right away and offers to undo', async () => {
    db.tasks = [reduxTask]
    await deleteReduxTask()

    expect(
      await screen.findByText('Tarefa "Estudar Redux Toolkit" excluída.'),
    ).toBeInTheDocument()
    expect(db.tasks).toEqual([])
    expect(
      await screen.findByText('Nenhuma tarefa neste quadro'),
    ).toBeInTheDocument()
  })

  it('brings the task back when undo is clicked', async () => {
    db.tasks = [reduxTask]
    const user = await deleteReduxTask()

    await user.click(await screen.findByRole('button', { name: 'Desfazer' }))

    expect(
      await screen.findByRole('heading', { name: 'Estudar Redux Toolkit' }),
    ).toBeInTheDocument()
    expect(db.tasks).toEqual([reduxTask])
  })

  it('shows an error when the task cannot be deleted', async () => {
    db.tasks = [reduxTask]
    renderApp('/boards/b1')
    const user = userEvent.setup()
    const menu = await screen.findByRole('button', {
      name: 'Ações da tarefa Estudar Redux Toolkit',
    })
    db.errors.tasks = { message: 'network error' }

    await user.click(menu)
    await user.click(await screen.findByRole('menuitem', { name: 'Excluir' }))

    expect(
      await screen.findByText(
        'Não foi possível excluir a tarefa. Tente de novo.',
      ),
    ).toBeInTheDocument()
  })
})

describe('board columns', () => {
  function column(name: string) {
    return screen.getByRole('region', { name })
  }

  beforeEach(() => {
    db.tasks = [
      reduxTask,
      {
        ...reduxTask,
        id: 't2',
        title: 'Ler docs do RTK Query',
        status: 'doing',
      },
      { ...reduxTask, id: 't3', title: 'Instalar Redux', status: 'done' },
    ]
  })

  it('groups the tasks by status', async () => {
    renderApp('/boards/b1')

    await screen.findByText('Estudar Redux Toolkit')
    expect(
      within(column('A fazer')).getByText('Estudar Redux Toolkit'),
    ).toBeInTheDocument()
    expect(
      within(column('Fazendo')).getByText('Ler docs do RTK Query'),
    ).toBeInTheDocument()
    expect(
      within(column('Concluída')).getByText('Instalar Redux'),
    ).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Fazendo 1' })).toBeInTheDocument()
  })

  it('moves a task to another column from its menu', async () => {
    const user = userEvent.setup()
    renderApp('/boards/b1')

    await user.click(
      await screen.findByRole('button', {
        name: 'Ações da tarefa Estudar Redux Toolkit',
      }),
    )
    await user.click(
      await screen.findByRole('menuitemradio', { name: 'Fazendo' }),
    )

    await waitFor(() =>
      expect(
        within(column('Fazendo')).getByText('Estudar Redux Toolkit'),
      ).toBeInTheDocument(),
    )
    expect(db.tasks[0]).toMatchObject({ status: 'doing' })
    expect(
      within(column('A fazer')).getByText('Nenhuma tarefa aqui.'),
    ).toBeInTheDocument()
  })

  it('moves a task to done when it is checked', async () => {
    const user = userEvent.setup()
    renderApp('/boards/b1')

    await user.click(
      await screen.findByRole('checkbox', {
        name: 'Concluir "Ler docs do RTK Query"',
      }),
    )

    await waitFor(() =>
      expect(
        within(column('Concluída')).getByText('Ler docs do RTK Query'),
      ).toBeInTheDocument(),
    )
  })

  it('creates a task right in a column', async () => {
    const user = userEvent.setup()
    renderApp('/boards/b1')

    await user.click(
      await screen.findByRole('button', {
        name: 'Adicionar tarefa em Fazendo',
      }),
    )

    const dialog = await screen.findByRole('dialog', { name: 'Nova tarefa' })
    expect(within(dialog).getByRole('radio', { name: 'Fazendo' })).toBeChecked()
  })
})

describe('board columns', () => {
  function column(name: string) {
    return screen.getByRole('region', { name })
  }

  beforeEach(() => {
    db.tasks = [
      reduxTask,
      {
        ...reduxTask,
        id: 't2',
        title: 'Ler docs do RTK Query',
        status: 'doing',
      },
      { ...reduxTask, id: 't3', title: 'Instalar Redux', status: 'done' },
    ]
  })

  it('groups the tasks by status', async () => {
    renderApp('/boards/b1')

    await screen.findByText('Estudar Redux Toolkit')
    expect(
      within(column('A fazer')).getByText('Estudar Redux Toolkit'),
    ).toBeInTheDocument()
    expect(
      within(column('Fazendo')).getByText('Ler docs do RTK Query'),
    ).toBeInTheDocument()
    expect(
      within(column('Concluída')).getByText('Instalar Redux'),
    ).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Fazendo 1' })).toBeInTheDocument()
  })

  it('moves a task to another column from its menu', async () => {
    const user = userEvent.setup()
    renderApp('/boards/b1')

    await user.click(
      await screen.findByRole('button', {
        name: 'Ações da tarefa Estudar Redux Toolkit',
      }),
    )
    await user.click(
      await screen.findByRole('menuitemradio', { name: 'Fazendo' }),
    )

    await waitFor(() =>
      expect(
        within(column('Fazendo')).getByText('Estudar Redux Toolkit'),
      ).toBeInTheDocument(),
    )
    expect(db.tasks[0]).toMatchObject({ status: 'doing' })
    expect(
      within(column('A fazer')).getByText('Nenhuma tarefa aqui.'),
    ).toBeInTheDocument()
  })

  it('moves a task to done when it is checked', async () => {
    const user = userEvent.setup()
    renderApp('/boards/b1')

    await user.click(
      await screen.findByRole('checkbox', {
        name: 'Concluir "Ler docs do RTK Query"',
      }),
    )

    await waitFor(() =>
      expect(
        within(column('Concluída')).getByText('Ler docs do RTK Query'),
      ).toBeInTheDocument(),
    )
  })

  it('creates a task right in a column', async () => {
    const user = userEvent.setup()
    renderApp('/boards/b1')

    await user.click(
      await screen.findByRole('button', {
        name: 'Adicionar tarefa em Fazendo',
      }),
    )

    const dialog = await screen.findByRole('dialog', { name: 'Nova tarefa' })
    expect(within(dialog).getByRole('radio', { name: 'Fazendo' })).toBeChecked()
  })
})
