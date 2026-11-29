import { baseApi } from '@/shared/api/baseApi'
import { supabase } from '@/shared/api/supabase'
import { toBoard, type Board } from '../model/board'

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
  }),
})

export const { useGetBoardsQuery } = boardApi
