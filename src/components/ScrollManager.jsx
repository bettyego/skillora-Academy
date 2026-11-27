import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Scrolls to top on page change, or to the #hash target when one is present. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      let tries = 0
      const tryScroll = () => {
        const el = document.getElementById(hash.slice(1))
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 88
          window.scrollTo({ top: y, behavior: 'smooth' })
        } else if (tries++ < 10) {
          setTimeout(tryScroll, 50)
        }
      }
      tryScroll()
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash])

  return null
}
