import { useEffect } from 'react'

/**
 * Sets the browser tab title and the meta description for the current page.
 * Call it at the top of each page component.
 */
export function usePageMeta(title: string, description: string) {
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
}
