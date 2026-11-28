import { createClient } from '@supabase/supabase-js'
import { getSupabaseConfig } from './config'
import type { Database } from './database.types'

const { url, key } = getSupabaseConfig(import.meta.env)

export const supabase = createClient<Database>(url, key)
