import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

/**
 * React Router changes the page without reloading, so the browser doesn't do its usual
 * scrolling. This component fills that gap after every navigation:
 *
 * - URL has a hash (e.g. /#selected-work): scroll to that element. Smoothly when we're
 *   already on that page; instantly when we just arrived from another page.
 * - No hash, new page: start at the top.
 * - Back/forward buttons without a hash: leave it to the browser.
 *
 * Elements land below the sticky header because of `scroll-margin-top` in index.css.
 * It renders nothing.
 */
export function ScrollToHash() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  // The page we were on before this navigation (null on first load).
  const previousPathname = useRef<string | null>(null)

  useEffect(() => {
    const cameFromAnotherPage = previousPathname.current !== pathname
    previousPathname.current = pathname

    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      // Wait one frame so the new page has rendered before we look for the element.
      const frame = requestAnimationFrame(() => {
        // A behavior set here overrides the CSS, so check the reduced-motion setting ourselves.
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        document.getElementById(id)?.scrollIntoView({
          behavior: cameFromAnotherPage || reduceMotion ? 'instant' : 'smooth',
          block: 'start',
        })
      })
      return () => cancelAnimationFrame(frame)
    }

    if (navigationType !== 'POP') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
    // `key` changes on every navigation, so clicking the same link twice still scrolls.
  }, [pathname, hash, key, navigationType])

  return null
}
