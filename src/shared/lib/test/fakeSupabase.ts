import type { Session } from '@supabase/supabase-js'
import { vi } from 'vitest'

type TableName = 'boards' | 'tasks' | 'user_settings'
type Row = Record<string, unknown>
type QueryError = { message: string }
type QueryResult = { data: Row[] | null; error: QueryError | null }

export type FakeDatabase = {
  session: Session | null
  boards: Row[]
  tasks: Row[]
  user_settings: Row[]
  errors: Partial<Record<TableName, QueryError>>
}

export const fakeSession = {
  user: { id: 'user-1', email: 'rodrigo@example.com' },
} as Session

export function createEmptyDatabase(): FakeDatabase {
  return { session: null, boards: [], tasks: [], user_settings: [], errors: {} }
}

export function resetDatabase(db: FakeDatabase) {
  Object.assign(db, createEmptyDatabase())
}

// An in-memory stand-in for the Supabase query builder, used only in tests.
export function createFakeSupabase(db: FakeDatabase) {
  function from(table: TableName) {
    let action: 'select' | 'insert' | 'update' | 'upsert' | 'delete' = 'select'
    let values: Record<string, unknown> = {}
    const filters: Record<string, unknown> = {}

    const matches = (row: Row) =>
      Object.entries(filters).every(([column, value]) => row[column] === value)

    function run(): QueryResult {
      const error = db.errors[table]
      if (error) return { data: null, error }

      if (action === 'insert') {
        const row = { id: `${table[0]}${db[table].length + 1}`, ...values }
        db[table] = [...db[table], row]
        return { data: [row], error: null }
      }

      if (action === 'upsert') {
        const [current] = db[table]
        const row = { ...current, ...values }
        db[table] = [row]
        return { data: [row], error: null }
      }

      if (action === 'update') {
        db[table] = db[table].map((row) =>
          matches(row) ? { ...row, ...values } : row,
        )
        return { data: db[table].filter(matches), error: null }
      }

      if (action === 'delete') {
        const removed = db[table].filter(matches)
        db[table] = db[table].filter((row) => !matches(row))
        return { data: removed, error: null }
      }

      return { data: db[table].filter(matches), error: null }
    }

    const query = {
      select: () => query,
      order: () => query,
      insert(newValues: Record<string, unknown>) {
        action = 'insert'
        values = newValues
        return query
      },
      update(changes: Record<string, unknown>) {
        action = 'update'
        values = changes
        return query
      },
      upsert(newValues: Record<string, unknown>) {
        action = 'upsert'
        values = newValues
        return query
      },
      delete() {
        action = 'delete'
        return query
      },
      eq(column: string, value: unknown) {
        filters[column] = value
        return query
      },
      async single() {
        const { data, error } = run()
        return { data: data?.[0] ?? null, error }
      },
      async maybeSingle() {
        const { data, error } = run()
        return { data: data?.[0] ?? null, error }
      },
      then<T>(onFulfilled: (result: QueryResult) => T) {
        return Promise.resolve(run()).then(onFulfilled)
      },
    }

    return query
  }

  return {
    auth: {
      onAuthStateChange: vi.fn(
        (callback: (event: string, session: Session | null) => void) => {
          callback('INITIAL_SESSION', db.session)
          return { data: { subscription: { unsubscribe: vi.fn() } } }
        },
      ),
      signInWithPassword: vi.fn(),
      signUp: vi.fn(),
      signOut: vi.fn(),
    },
    from: vi.fn(from),
  }
}
