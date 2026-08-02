import { useEffect, useState } from 'react'

export const useMediaQuery = (query: string) => {
  const getMatches = () => (typeof window !== 'undefined' ? window.matchMedia(query).matches : false)

  const [value, setValue] = useState(getMatches)

  useEffect(() => {
    const onChange = (event: MediaQueryListEvent) => {
      setValue(event.matches)
    }

    const result = window.matchMedia(query)
    result.addEventListener('change', onChange)

    return () => result.removeEventListener('change', onChange)
  }, [query])

  return value
}
