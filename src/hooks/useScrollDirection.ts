import { useEffect, useRef, useState } from 'react'

/**
 * Tracks scroll direction and position so the Navbar island can
 * translate off-screen on scroll-down and return on scroll-up.
 */
export function useScrollDirection(threshold = 12) {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    lastY.current = window.scrollY

    const handleScroll = () => {
      const currentY = window.scrollY
      const delta = currentY - lastY.current

      setScrolled(currentY > 20)

      if (Math.abs(delta) < threshold) return

      if (currentY <= 80) {
        setHidden(false)
      } else if (delta > 0) {
        setHidden(true)
      } else {
        setHidden(false)
      }

      lastY.current = currentY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  return { hidden, scrolled }
}
