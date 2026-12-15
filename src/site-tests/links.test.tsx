/*
 * Link checks for every page.
 *
 * Each page is drawn in full (with the mobile menu open, so its links are included too),
 * then every link is checked: it goes to a real page or file, any #section it points at
 * exists on that page, and outside links open safely in a new tab.
 *
 * Outside sites aren't visited: LinkedIn turns away automated visits, so the test would fail
 * at random. Checking that the address is exactly right is the part that matters.
 */
import { screen, within } from '@testing-library/react'
import { beforeAll, describe, expect, test } from 'vitest'
import { homePageMeta } from '../content/pageMeta'
import { nextProject, projectCardId, projectPath, projects } from '../content/projects'
import { anchors, site } from '../content/site'
import { siteFileExists } from '../test/files'
import { renderPage, sitePaths } from '../test/renderPage'

/** The only outside addresses the site links to. A new one should be added here on purpose. */
const EXTERNAL_LINKS: string[] = [site.linkedInUrl, site.githubUrl]

/** New-tab links that skip the ↗ arrow on purpose: the footer's small "See the code" link. */
const NO_ARROW_LINKS: string[] = [site.githubUrl]

const BASE = 'https://scottdesign.info'

/** Draws a page and opens the mobile menu, so every link the page can show is in the document. */
async function renderWithMenuOpen(path: string) {
  const view = renderPage(path)
  await view.user.click(screen.getByRole('button', { name: 'Open menu' }))
  return view
}

// The ids each page has, e.g. '/' → {'selected-work', 'about', 'contact', …}.
const idsByPage = new Map<string, Set<string>>()

beforeAll(async () => {
  for (const path of sitePaths) {
    const { unmount } = await renderWithMenuOpen(path)
    idsByPage.set(path, new Set([...document.querySelectorAll('[id]')].map((element) => element.id)))
    unmount()
  }
})

describe.each(sitePaths)('links on %s', (pagePath) => {
  test('every link goes to a real page, file or section', async () => {
    await renderWithMenuOpen(pagePath)
    const links = [...document.querySelectorAll('a')]
    expect(links.length).toBeGreaterThan(0)

    for (const link of links) {
      const href = link.getAttribute('href') ?? ''
      // Shown when a check fails, so it's clear which link is broken.
      const which = `"${link.textContent?.trim() || link.getAttribute('aria-label')}" (${href}) on ${pagePath}`

      expect(href, `empty link: ${which}`).not.toMatch(/^#?$/)
      expect(link, `link with no name: ${which}`).toHaveAccessibleName()

      if (href.startsWith('mailto:')) {
        expect(href, which).toBe(`mailto:${site.email}`)
      } else if (/^https?:/.test(href)) {
        expect(EXTERNAL_LINKS, `unexpected outside link: ${which}`).toContain(href)
        expect(link, which).toHaveAttribute('target', '_blank')
      } else {
        // A link inside the site. Work out the full address it points to from this page.
        const url = new URL(href, BASE + pagePath)
        const isFile = /\.[a-z0-9]+$/i.test(url.pathname)
        if (isFile) {
          expect(siteFileExists(url.pathname), `missing file: ${which}`).toBe(true)
        } else {
          expect(sitePaths, `no such page: ${which}`).toContain(url.pathname)
        }
        if (url.hash) {
          const id = decodeURIComponent(url.hash.slice(1))
          expect([...idsByPage.get(url.pathname)!], `no #${id} on ${url.pathname}: ${which}`).toContain(id)
        }
      }

      if (link.getAttribute('target') === '_blank') {
        // A link that opens a new tab mustn't give that tab control of this one…
        expect(link.getAttribute('rel') ?? '', which).toMatch(/\bnoopener\b/)
        // …and shows the ↗ arrow (unless it's on the list above) and tells screen readers
        // it opens a new tab.
        if (!NO_ARROW_LINKS.includes(href)) {
          expect(link.querySelector('.new-tab-link__icon'), `no ↗ arrow: ${which}`).not.toBeNull()
        }
        expect(link, which).toHaveAccessibleName(expect.stringContaining('opens in a new tab'))
      }
    }
  })

  test('header links go where CLAUDE.md says', () => {
    renderPage(pagePath)
    const nav = within(screen.getByRole('banner')).getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'Work' })).toHaveAttribute('href', `/#${anchors.selectedWork}`)
    expect(within(nav).getByRole('link', { name: 'About' })).toHaveAttribute('href', `/#${anchors.about}`)
    // "Get in touch" stays on the current page and scrolls to its footer.
    const contactHref = pagePath === '/' ? `/#${anchors.contact}` : `${pagePath}#${anchors.contact}`
    expect(within(nav).getByRole('link', { name: 'Get in touch' })).toHaveAttribute('href', contactHref)
    expect(screen.getByRole('contentinfo')).toHaveAttribute('id', anchors.contact)
  })

  test('Resume links open the PDF in a new tab', () => {
    renderPage(pagePath)
    const resumeLinks = screen.getAllByRole('link', { name: 'Resume (PDF, opens in a new tab)' })
    expect(resumeLinks.length).toBeGreaterThan(0)
    for (const link of resumeLinks) {
      expect(link).toHaveAttribute('href', '/Scott-Andersen-Resume.pdf')
      expect(link).toHaveAttribute('target', '_blank')
    }
  })
})

describe('project order', () => {
  // From CLAUDE.md. Changing the order is a decision, so this test has to be updated by hand.
  const ORDER = ['store-resources', 'playbuilder', 'partner-hub', 'eagle-prep']

  test('projects are in the agreed order', () => {
    expect(projects.map((project) => project.slug)).toEqual(ORDER)
  })

  test('home page cards are in that order and link to their case studies', () => {
    renderPage(homePageMeta.path)
    const cards = screen.getAllByRole('article')
    expect(cards.map((card) => card.id)).toEqual(ORDER.map(projectCardId))
    cards.forEach((card, index) => {
      for (const link of within(card).getAllByRole('link')) {
        expect(link).toHaveAttribute('href', projectPath(ORDER[index]))
      }
    })
  })

  test.each(projects.map((project) => [project.name, project] as const))(
    '%s: "← All work" returns to its card and "Next" goes to the next project',
    (_name, project) => {
      renderPage(projectPath(project.slug))
      expect(screen.getByRole('link', { name: '← All work' })).toHaveAttribute('href', `/#${projectCardId(project.slug)}`)

      const expectedNext = ORDER[(ORDER.indexOf(project.slug) + 1) % ORDER.length]
      expect(nextProject(project).slug).toBe(expectedNext)
      expect(screen.getByRole('link', { name: /^Next — / })).toHaveAttribute('href', projectPath(expectedNext))
    },
  )
})

describe('pages that don’t exist', () => {
  test.each(['/nope', '/work/nope', '/work/'])('%s shows the 404 page', (path) => {
    renderPage(path)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('This page doesn’t exist.')
    expect(screen.getByRole('link', { name: '← Back to home' })).toHaveAttribute('href', '/')
  })
})
