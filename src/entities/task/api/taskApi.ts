import { baseApi } from '@/shared/api/baseApi'
import { supabase } from '@/shared/api/supabase'
import {
  toTask,
  type Task,
  type TaskInput,
  type TaskStatus,
} from '../model/task'

export const taskApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getTasks: build.query<Task[], void>({
      async queryFn() {
        const { data, error } = await supabase
          .from('tasks')
          .select('*')
          .order('due_date')
          .order('due_time', { nullsFirst: true })

        if (error) {
          return { error: { message: error.message } }
        }

        return { data: data.map(toTask) }
      },
      providesTags: ['Task'],
    }),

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

    setTaskStatus: build.mutation<Task, { id: string; status: TaskStatus }>({
      async queryFn({ id, status }) {
        const { data, error } = await supabase
          .from('tasks')
          .update({ status })
          .eq('id', id)
          .select()
          .single()

        if (error) {
          return { error: { message: error.message } }
        }

        return { data: toTask(data) }
      },
      async onQueryStarted(
        { id, status },
        { dispatch, getState, queryFulfilled },
      ) {
        const changeStatus = (tasks: Task[]) => {
          const task = tasks.find((item) => item.id === id)
          if (task) task.status = status
        }

        const patches = taskApi.util
          .selectInvalidatedBy(getState(), ['Task'])
          .flatMap(({ endpointName, originalArgs }) => {
            if (endpointName === 'getTasks') {
              return dispatch(
                taskApi.util.updateQueryData(
                  'getTasks',
                  undefined,
                  changeStatus,
                ),
              )
            }
            if (endpointName === 'getBoardTasks') {
              return dispatch(
                taskApi.util.updateQueryData(
                  'getBoardTasks',
                  originalArgs as string,
                  changeStatus,
                ),
              )
            }
            return []
          })

        try {
          await queryFulfilled
        } catch {
          patches.forEach((patch) => patch.undo())
        }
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
  useGetTasksQuery,
  useGetBoardTasksQuery,
  useSetTaskStatusMutation,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
  useRestoreTaskMutation,
} = taskApi
