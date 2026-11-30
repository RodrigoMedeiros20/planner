import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { LoaderCircle, MailCheck } from 'lucide-react'
import { supabase } from '@/shared/api/supabase'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { PasswordInput } from '@/shared/ui/password-input'
import { Label } from '@/shared/ui/label'
import { getAuthErrorKey, type AuthErrorKey } from '../model/getAuthErrorKey'
import { FormError } from '@/shared/ui/form-error'

export function SignUpForm() {
  const { t } = useTranslation()
  const [errorKey, setErrorKey] = useState<AuthErrorKey | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [pendingEmail, setPendingEmail] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email'))

    setErrorKey(null)
    setIsSubmitting(true)

    const { data, error } = await supabase.auth.signUp({
      email,
      password: String(formData.get('password')),
      options: {
        data: { name: String(formData.get('name')).trim() },
        emailRedirectTo: window.location.origin,
      },
    })

    setIsSubmitting(false)

    if (error) {
      setErrorKey(getAuthErrorKey(error))
      return
    }

    if (!data.session) {
      setPendingEmail(email)
    }
  }

  if (pendingEmail) {
    return (
      <div
        role="status"
        className="animate-rise flex flex-col items-center gap-3 text-center"
      >
        <span className="bg-accent text-accent-foreground flex size-12 items-center justify-center rounded-full">
          <MailCheck className="size-6" aria-hidden="true" />
        </span>
        <p className="font-semibold">{t('auth.signUp.checkEmailTitle')}</p>
        <p className="text-muted-foreground text-sm">
          {t('auth.signUp.checkEmail', { email: pendingEmail })}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor="name">{t('auth.name')}</Label>
        <Input
          id="name"
          name="name"
          autoComplete="given-name"
          required
          className="h-11"
        />
      </div>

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
          autoComplete="new-password"
          minLength={6}
          required
          aria-describedby="password-hint"
          className="h-11"
        />
        <p id="password-hint" className="text-muted-foreground text-xs">
          {t('auth.signUp.passwordHint')}
        </p>
      </div>

      <FormError message={errorKey && t(errorKey)} />

      <Button type="submit" disabled={isSubmitting} className="h-11">
        {isSubmitting && (
          <LoaderCircle className="animate-spin" aria-hidden="true" />
        )}
        {t('auth.signUp.submit')}
      </Button>
    </form>
  )
}
