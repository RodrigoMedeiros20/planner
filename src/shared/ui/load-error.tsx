import { CircleAlert, RotateCw } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'

type LoadErrorProps = {
  title: string
  onRetry: () => void
}

export function LoadError({ title, onRetry }: LoadErrorProps) {
  const { t } = useTranslation()

  return (
    <Alert variant="destructive" className="animate-rise max-w-md">
      <CircleAlert aria-hidden="true" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>
        <Button
          type="button"
          variant="outline"
          onClick={() => onRetry()}
          className="text-foreground mt-2 h-11 gap-2 px-4"
        >
          <RotateCw aria-hidden="true" />
          {t('common.retry')}
        </Button>
      </AlertDescription>
    </Alert>
  )
}
