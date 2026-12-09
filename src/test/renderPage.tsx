import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import { allPageMeta } from '../content/pageMeta'

/** Every page on the site: '/', '/work/store-resources', … */
export const sitePaths = allPageMeta.map((page) => page.path)

/**
 * Draws the whole site (header, page, footer) as if the browser had opened `path`.
 * MemoryRouter stands in for the address bar. `user` clicks and types like a person would.
 */
export function renderPage(path: string) {
  const user = userEvent.setup()
  const result = render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
  return { user, ...result }
}
