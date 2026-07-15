import { useEffect, useState } from 'react'

const MOBILE_QUERY = '(max-width: 767px)'
const TABLET_QUERY = '(max-width: 1023px)'

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') {
      return false
    }

    return window.matchMedia(query).matches
  })

  useEffect(() => {
    const media = window.matchMedia(query)
    const onChange = () => setMatches(media.matches)

    onChange()
    media.addEventListener('change', onChange)

    return () => media.removeEventListener('change', onChange)
  }, [query])

  return matches
}

export function useIsMobile() {
  return useMediaQuery(MOBILE_QUERY)
}

export function useIsTablet() {
  return useMediaQuery(TABLET_QUERY)
}
