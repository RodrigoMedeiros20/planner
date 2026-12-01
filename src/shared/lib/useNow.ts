import { useEffect, useState } from 'react'

const ONE_MINUTE_IN_MS = 60 * 1000

export function useNow(intervalMs = ONE_MINUTE_IN_MS) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])

  return now
}
