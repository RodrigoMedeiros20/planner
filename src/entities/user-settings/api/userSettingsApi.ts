import { baseApi } from '@/shared/api/baseApi'
import { supabase } from '@/shared/api/supabase'
import { toUserSettings, type UserSettings } from '../model/userSettings'

export const userSettingsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getUserSettings: build.query<UserSettings, void>({
      async queryFn() {
        const { data, error } = await supabase
          .from('user_settings')
          .select('due_soon_hours')
          .maybeSingle()

        if (error) {
          return { error: { message: error.message } }
        }

        return { data: toUserSettings(data) }
      },
      providesTags: ['UserSettings'],
    }),

    updateUserSettings: build.mutation<UserSettings, UserSettings>({
      async queryFn({ dueSoonHours }) {
        const { data, error } = await supabase
          .from('user_settings')
          .upsert({ due_soon_hours: dueSoonHours }, { onConflict: 'user_id' })
          .select('due_soon_hours')
          .single()

        if (error) {
          return { error: { message: error.message } }
        }

        return { data: toUserSettings(data) }
      },
      async onQueryStarted(settings, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          userSettingsApi.util.updateQueryData(
            'getUserSettings',
            undefined,
            (draft) => {
              Object.assign(draft, settings)
            },
          ),
        )

        try {
          await queryFulfilled
        } catch {
          patch.undo()
        }
      },
      invalidatesTags: ['UserSettings'],
    }),
  }),
})

export const { useGetUserSettingsQuery, useUpdateUserSettingsMutation } =
  userSettingsApi

export function useDefaultDueSoonHours() {
  const { data } = useGetUserSettingsQuery()
  return data?.dueSoonHours ?? undefined
}
