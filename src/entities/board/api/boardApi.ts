import { baseApi } from '@/shared/api/baseApi'
import { supabase } from '@/shared/api/supabase'
import { toBoard, type Board, type BoardInput } from '../model/board'

export const boardApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getBoards: build.query<Board[], void>({
      async queryFn() {
        const { data, error } = await supabase
          .from('boards')
          .select('*')
          .order('created_at')

        if (error) {
          return { error: { message: error.message } }
        }

        return { data: data.map(toBoard) }
      },
      providesTags: ['Board'],
    }),

    createBoard: build.mutation<Board, BoardInput>({
      async queryFn(input) {
        const { data, error } = await supabase
          .from('boards')
          .insert(input)
          .select()
          .single()

        if (error) {
          return { error: { message: error.message } }
        }

        return { data: toBoard(data) }
      },
      invalidatesTags: ['Board'],
    }),

    updateBoard: build.mutation<Board, BoardInput & { id: string }>({
      async queryFn({ id, ...changes }) {
        const { data, error } = await supabase
          .from('boards')
          .update(changes)
          .eq('id', id)
          .select()
          .single()

        if (error) {
          return { error: { message: error.message } }
        }

        return { data: toBoard(data) }
      },
      invalidatesTags: ['Board'],
    }),

    deleteBoard: build.mutation<null, string>({
      async queryFn(id) {
        const { error } = await supabase.from('boards').delete().eq('id', id)

        if (error) {
          return { error: { message: error.message } }
        }

        return { data: null }
      },
      invalidatesTags: ['Board', 'Task'],
    }),
  }),
})

export const {
  useGetBoardsQuery,
  useCreateBoardMutation,
  useUpdateBoardMutation,
  useDeleteBoardMutation,
} = boardApi
