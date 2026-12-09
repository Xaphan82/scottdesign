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
    const firstLoad = previousPathname.current === null
    const cameFromAnotherPage = previousPathname.current !== pathname
    previousPathname.current = pathname

    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      // Wait one frame so the new page has rendered before we look for the element.
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(id)
        if (!target) return
        // A behavior set here overrides the CSS, so check the reduced-motion setting ourselves.
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        target.scrollIntoView({
          behavior: cameFromAnotherPage || reduceMotion ? 'instant' : 'smooth',
          block: 'start',
        })
        // Keyboard and screen reader users continue from the section they jumped to.
        if (!firstLoad) moveFocusTo(target)
      })
      return () => cancelAnimationFrame(frame)
    }

    if (navigationType !== 'POP') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
    // On a new page, focus its heading, so screen readers announce where you are
    // and Tab continues from the top of the content.
    if (cameFromAnotherPage && !firstLoad) {
      const heading = document.querySelector<HTMLElement>('main h1')
      if (heading) moveFocusTo(heading)
    }
    // `key` changes on every navigation, so clicking the same link twice still scrolls.
  }, [pathname, hash, key, navigationType])

  return null
}

/**
 * Focus an element that isn't normally focusable (a section or heading) without scrolling.
 * tabIndex -1 allows focusing it from code while keeping it out of the Tab order.
 */
function moveFocusTo(element: HTMLElement) {
  if (!element.hasAttribute('tabindex')) element.setAttribute('tabindex', '-1')
  element.focus({ preventScroll: true })
}
