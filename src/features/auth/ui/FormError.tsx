type FormErrorProps = {
  message: string | null
}

export function FormError({ message }: FormErrorProps) {
  if (!message) return null

  return (
    <p
      role="alert"
      className="bg-destructive/10 text-destructive animate-rise rounded-lg px-3 py-2.5 text-sm"
    >
      {message}
    </p>
  )
}
