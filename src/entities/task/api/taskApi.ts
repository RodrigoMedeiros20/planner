import { baseApi } from '@/shared/api/baseApi'
import { supabase } from '@/shared/api/supabase'
import { toTask, type Task, type TaskInput } from '../model/task'

export const taskApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getBoardTasks: build.query<Task[], string>({
      async queryFn(boardId) {
        const { data, error } = await supabase
          .from('tasks')
          .select('*')
          .eq('board_id', boardId)
          .order('due_date')
          .order('due_time', { nullsFirst: true })

        if (error) {
          return { error: { message: error.message } }
        }

        return { data: data.map(toTask) }
      },
      providesTags: ['Task'],
    }),

    createTask: build.mutation<Task, TaskInput>({
      async queryFn(input) {
        const { data, error } = await supabase
          .from('tasks')
          .insert(input)
          .select()
          .single()

        if (error) {
          return { error: { message: error.message } }
        }

        return { data: toTask(data) }
      },
      invalidatesTags: ['Task'],
    }),

    updateTask: build.mutation<Task, TaskInput & { id: string }>({
      async queryFn({ id, ...changes }) {
        const { data, error } = await supabase
          .from('tasks')
          .update(changes)
          .eq('id', id)
          .select()
          .single()

        if (error) {
          return { error: { message: error.message } }
        }

        return { data: toTask(data) }
      },
      invalidatesTags: ['Task'],
    }),

    deleteTask: build.mutation<Task, string>({
      async queryFn(id) {
        const { data, error } = await supabase
          .from('tasks')
          .delete()
          .eq('id', id)
          .select()
          .single()

        if (error) {
          return { error: { message: error.message } }
        }

        return { data: toTask(data) }
      },
      invalidatesTags: ['Task'],
    }),

    restoreTask: build.mutation<Task, Task>({
      async queryFn(task) {
        const { data, error } = await supabase
          .from('tasks')
          .insert(task)
          .select()
          .single()

        if (error) {
          return { error: { message: error.message } }
        }

        return { data: toTask(data) }
      },
      invalidatesTags: ['Task'],
    }),
  }),
})

export const {
  useGetBoardTasksQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
  useRestoreTaskMutation,
} = taskApi
