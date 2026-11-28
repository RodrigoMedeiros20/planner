import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { SignUpForm } from '@/features/auth'
import { routePaths } from '@/shared/config/routes'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/shared/ui/card'

export function SignUpPage() {
  const { t } = useTranslation()

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h1 className="text-2xl font-bold tracking-tight">
            {t('auth.signUp.title')}
          </h1>
        </CardTitle>
        <CardDescription>{t('auth.signUp.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <SignUpForm />
      </CardContent>
      <CardFooter className="justify-center gap-1 text-sm">
        <span className="text-muted-foreground">
          {t('auth.signUp.hasAccount')}
        </span>
        <Link
          to={routePaths.signIn}
          className="text-primary font-semibold hover:underline"
        >
          {t('auth.signUp.goToSignIn')}
        </Link>
      </CardFooter>
    </Card>
  )
}
