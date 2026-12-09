import { screen } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import { allPageMeta } from '../content/pageMeta'
import { renderPage } from '../test/renderPage'

function description() {
  return document.querySelector('meta[name="description"]')?.getAttribute('content')
}
function noIndex() {
  return document.querySelector('meta[name="robots"][content="noindex"]')
}

describe('page titles and descriptions', () => {
  test.each(allPageMeta.map((page) => [page.path, page] as const))('%s sets its own', (path, page) => {
    renderPage(path)
    expect(document.title).toBe(page.title)
    expect(description()).toBe(page.description)
    expect(noIndex()).toBeNull()
  })

  test('the 404 page asks search engines not to list it, and only while it’s showing', async () => {
    const { user } = renderPage('/nope')
    expect(document.title).toBe('Page not found · Scott Andersen')
    expect(noIndex()).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: '← Back to home' }))
    expect(document.title).toBe(allPageMeta[0].title)
    expect(noIndex()).toBeNull()
  })
})
