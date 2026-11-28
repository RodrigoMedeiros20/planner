import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { SignInForm } from '@/features/auth'
import { routePaths } from '@/shared/config/routes'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/shared/ui/card'

export function SignInPage() {
  const { t } = useTranslation()

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h1 className="text-2xl font-bold tracking-tight">
            {t('auth.signIn.title')}
          </h1>
        </CardTitle>
        <CardDescription>{t('auth.signIn.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <SignInForm />
      </CardContent>
      <CardFooter className="justify-center gap-1 text-sm">
        <span className="text-muted-foreground">
          {t('auth.signIn.noAccount')}
        </span>
        <Link
          to={routePaths.signUp}
          className="text-primary font-semibold hover:underline"
        >
          {t('auth.signIn.goToSignUp')}
        </Link>
      </CardFooter>
    </Card>
  )
}
