import { CircleAlert } from 'lucide-react'
import { Alert, AlertDescription } from '@/shared/ui/alert'

type FormErrorProps = {
  message: string | null
}

export function FormError({ message }: FormErrorProps) {
  if (!message) return null

  return (
    <Alert variant="destructive" className="animate-rise">
      <CircleAlert aria-hidden="true" />
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  )
}
