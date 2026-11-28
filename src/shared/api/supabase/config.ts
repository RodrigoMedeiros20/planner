type SupabaseEnv = {
  VITE_SUPABASE_URL?: string
  VITE_SUPABASE_PUBLISHABLE_KEY?: string
}

export function getSupabaseConfig(env: SupabaseEnv) {
  const url = env.VITE_SUPABASE_URL
  const key = env.VITE_SUPABASE_PUBLISHABLE_KEY

  if (!url || !key) {
    throw new Error(
      'Missing Supabase environment variables. Copy .env.example to .env.local and fill in the values.',
    )
  }

  if (new URL(url).pathname !== '/') {
    throw new Error(
      'VITE_SUPABASE_URL must be only the project URL (https://<project>.supabase.co), without /rest/v1.',
    )
  }

  return { url, key }
}
