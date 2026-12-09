import { useEffect } from 'react'

/**
 * Sets the browser tab title and the meta description for the current page.
 * Call it at the top of each page component.
 *
 * `noIndex` asks search engines not to list the page. The 404 page uses it: the server
 * answers unknown addresses with the app (status 200), so without it a search engine
 * could treat "Page not found" as a real page.
 */
export function usePageMeta(title: string, description: string, { noIndex = false } = {}) {
  useEffect(() => {
    document.title = title

    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.content = description
  }, [title, description])

  useEffect(() => {
    if (!noIndex) return
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex'
    document.head.appendChild(robots)
    // Removed again when you leave the page.
    return () => robots.remove()
  }, [noIndex])
}
