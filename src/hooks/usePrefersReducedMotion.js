import { useEffect, useState } from 'react'

// A custom hook: a function whose name starts with "use" and that calls other
// hooks. Any component can call it to find out whether the visitor has asked
// their operating system for less motion, and it re-renders that component if
// they change the setting while the page is open.
const QUERY = '(prefers-reduced-motion: reduce)'

export default function usePrefersReducedMotion() {
  // The function form of useState runs once, on the first render
  const [reduced, setReduced] = useState(() => window.matchMedia(QUERY).matches)

  useEffect(() => {
    const media = window.matchMedia(QUERY)
    const onChange = () => setReduced(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return reduced
}
