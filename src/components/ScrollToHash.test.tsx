import { screen, waitFor, within } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { projectCardId } from '../content/projects'
import { renderPage } from '../test/renderPage'

/** The elements scrollIntoView was called on, in order. (setup.ts records the calls.) */
function scrolledTo() {
  return vi.mocked(Element.prototype.scrollIntoView).mock.contexts as Element[]
}

describe('scrolling to sections', () => {
  test('"← All work" goes home and scrolls to that project’s card', async () => {
    const { user } = renderPage('/work/partner-hub')
    await user.click(screen.getByRole('link', { name: '← All work' }))

    const card = await waitFor(() => {
      const element = document.getElementById(projectCardId('partner-hub'))
      expect(element).toBeInTheDocument()
      return element!
    })
    await waitFor(() => expect(scrolledTo()).toContain(card))
    // Keyboard users continue from the card.
    expect(card).toHaveFocus()
  })

  test('header "Work" on a case study goes home to Selected work', async () => {
    const { user } = renderPage('/work/eagle-prep')
    const nav = within(screen.getByRole('banner')).getByRole('navigation', { name: 'Main' })
    await user.click(within(nav).getByRole('link', { name: 'Work' }))
    await waitFor(() => expect(scrolledTo()).toContain(document.getElementById('selected-work')))
  })

  test('a Jump to link scrolls to its section', async () => {
    const { user } = renderPage('/work/store-resources')
    const jumpLinks = [...document.querySelectorAll<HTMLAnchorElement>('a.case-summary__link')]
    expect(jumpLinks.length).toBeGreaterThan(0)
    const last = jumpLinks[jumpLinks.length - 1]
    await user.click(last)
    const target = document.getElementById(last.hash.slice(1))
    await waitFor(() => expect(scrolledTo()).toContain(target))
  })

  test('going to a new page starts at the top and focuses its heading', async () => {
    const { user } = renderPage('/work/playbuilder')
    await user.click(screen.getByRole('link', { name: /^Next — / }))
    expect(window.scrollTo).toHaveBeenCalled()
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus()
  })
})
