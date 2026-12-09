/*
 * Checks on the site's content and files: images, share images, case studies and the sitemap.
 */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, test } from 'vitest'
import { caseStudies } from '../content/case-studies'
import { allPageMeta, SITE_URL } from '../content/pageMeta'
import { projects } from '../content/projects'
import { imageSize, PUBLIC_DIR, siteFileExists } from '../test/files'
import { renderPage, sitePaths } from '../test/renderPage'

describe.each(sitePaths)('images on %s', (pagePath) => {
  test('every image exists, has alt text, and its width and height match the file', () => {
    renderPage(pagePath)
    // Includes the closed Quick look panels: they're in the page, just hidden.
    const images = [...document.querySelectorAll('img')]
    expect(images.length).toBeGreaterThan(0)

    for (const image of images) {
      const src = image.getAttribute('src') ?? ''
      expect(siteFileExists(src), `missing image: ${src}`).toBe(true)

      // Alt text describes the image for screen readers. Every image on this site has some.
      expect(image.getAttribute('alt')?.trim(), `no alt text: ${src}`).toBeTruthy()

      // width and height reserve the space before the image loads, so the page doesn't jump.
      // They must match the file's shape (same width-to-height ratio, within half a percent).
      const declared = { width: Number(image.getAttribute('width')), height: Number(image.getAttribute('height')) }
      expect(declared.width, `no width: ${src}`).toBeGreaterThan(0)
      expect(declared.height, `no height: ${src}`).toBeGreaterThan(0)
      const actual = imageSize(path.join(PUBLIC_DIR, src))
      const declaredRatio = declared.width / declared.height
      const actualRatio = actual.width / actual.height
      expect(
        Math.abs(declaredRatio / actualRatio - 1),
        `${src} is ${actual.width}×${actual.height} but the page says ${declared.width}×${declared.height}`,
      ).toBeLessThan(0.005)
    }
  })
})

describe('link previews', () => {
  test.each(allPageMeta.map((page) => [page.path, page] as const))(
    '%s has a 1200×627 share image',
    (_path, page) => {
      expect(siteFileExists(page.image), `missing ${page.image}`).toBe(true)
      expect(imageSize(path.join(PUBLIC_DIR, page.image))).toEqual({ width: 1200, height: 627 })
      expect(page.title).toBeTruthy()
      expect(page.description).toBeTruthy()
      expect(page.imageAlt).toBeTruthy()
    },
  )
})

describe('case studies', () => {
  test('every project has a case study, and every case study belongs to a project', () => {
    const projectSlugs = projects.map((project) => project.slug).sort()
    expect(Object.keys(caseStudies).sort()).toEqual(projectSlugs)
  })

  test('project slugs are unique', () => {
    const slugs = projects.map((project) => project.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  test.each(projects.map((project) => [project.name, project.slug] as const))(
    '%s: each page has one h1 and section ids are unique',
    (_name, slug) => {
      renderPage(`/work/${slug}`)
      expect(document.querySelectorAll('h1')).toHaveLength(1)
      const ids = [...document.querySelectorAll('[id]')].map((element) => element.id)
      expect(ids.filter((id, index) => ids.indexOf(id) !== index), 'repeated ids').toEqual([])
    },
  )
})

describe('search engine files', () => {
  test('sitemap.xml lists exactly the site’s pages', () => {
    const sitemap = readFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), 'utf8')
    const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])
    expect(listed.sort()).toEqual(allPageMeta.map((page) => SITE_URL + page.path).sort())
  })

  test('robots.txt points to the sitemap', () => {
    const robots = readFileSync(path.join(PUBLIC_DIR, 'robots.txt'), 'utf8')
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`)
  })

  test('none of the files CLAUDE.md rules out exist', () => {
    // Cloudflare serves the 404 through the app; these would get in the way.
    for (const file of ['404.html', '_redirects', 'vercel.json', 'netlify.toml']) {
      expect(siteFileExists(file), file).toBe(false)
      expect(siteFileExists(file, path.resolve(PUBLIC_DIR, '..')), file).toBe(false)
    }
  })
})
