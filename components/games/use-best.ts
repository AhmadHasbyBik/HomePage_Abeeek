import { useCallback, useEffect, useState } from 'react'

// Best score kept in localStorage. `lowerIsBetter` for times and move counts.
export default function useBest(key: string, lowerIsBetter = false) {
  const [best, setBest] = useState<number | null>(null)

  useEffect(() => {
    const stored = Number(localStorage.getItem(key))
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (stored > 0) setBest(stored)
  }, [key])

  // Saves `value` if it beats the current best; returns true when it does
  const submit = useCallback(
    (value: number) => {
      if (value <= 0) return false
      const stored = Number(localStorage.getItem(key)) || null
      const better =
        stored === null || (lowerIsBetter ? value < stored : value > stored)
      if (better) {
        localStorage.setItem(key, String(value))
        setBest(value)
      }
      return better
    },
    [key, lowerIsBetter]
  )

  return [best, submit] as const
}
