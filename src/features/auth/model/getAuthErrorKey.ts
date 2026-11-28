import type { AuthError } from '@supabase/supabase-js'

const knownErrors = {
  invalid_credentials: 'auth.errors.invalidCredentials',
  email_not_confirmed: 'auth.errors.emailNotConfirmed',
  user_already_exists: 'auth.errors.userAlreadyExists',
  weak_password: 'auth.errors.weakPassword',
  over_email_send_rate_limit: 'auth.errors.tooManyRequests',
  over_request_rate_limit: 'auth.errors.tooManyRequests',
} as const

export type AuthErrorKey =
  (typeof knownErrors)[keyof typeof knownErrors] | 'auth.errors.generic'

export function getAuthErrorKey(error: AuthError): AuthErrorKey {
  return (
    knownErrors[error.code as keyof typeof knownErrors] ?? 'auth.errors.generic'
  )
}
