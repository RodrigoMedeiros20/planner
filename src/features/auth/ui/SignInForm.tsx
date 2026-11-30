import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { LoaderCircle } from 'lucide-react'
import { supabase } from '@/shared/api/supabase'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { getAuthErrorKey, type AuthErrorKey } from '../model/getAuthErrorKey'
import { FormError } from '@/shared/ui/form-error'
import { PasswordInput } from '@/shared/ui/password-input'

export function SignInForm() {
  const { t } = useTranslation()
  const [errorKey, setErrorKey] = useState<AuthErrorKey | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    setErrorKey(null)
    setIsSubmitting(true)

    const { error } = await supabase.auth.signInWithPassword({
      email: String(formData.get('email')),
      password: String(formData.get('password')),
    })

    setIsSubmitting(false)

    if (error) {
      setErrorKey(getAuthErrorKey(error))
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">{t('auth.email')}</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="h-11"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="password">{t('auth.password')}</Label>
        <PasswordInput
          id="password"
          name="password"
          autoComplete="current-password"
          required
          className="h-11"
        />
      </div>

      <FormError message={errorKey && t(errorKey)} />

      <Button type="submit" disabled={isSubmitting} className="h-11">
        {isSubmitting && (
          <LoaderCircle className="animate-spin" aria-hidden="true" />
        )}
        {t('auth.signIn.submit')}
      </Button>
    </form>
  )
}
