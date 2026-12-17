// @vitest-environment node
/*
 * Builds the site into a temporary folder and checks what Cloudflare will serve:
 * each page has its own HTML file with the right link preview tags.
 * (Runs in plain Node, not the simulated browser, because it builds rather than draws.)
 */
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { build } from 'vite'
import { afterAll, beforeAll, describe, expect, test } from 'vitest'
import { allPageMeta, SITE_URL } from '../content/pageMeta'
import { siteFileExists } from '../test/files'

const ROOT = path.resolve(import.meta.dirname, '../..')
const outDir = mkdtempSync(path.join(tmpdir(), 'scottdesign-build-'))

beforeAll(async () => {
  await build({
    root: ROOT,
    configFile: path.join(ROOT, 'vite.config.ts'),
    logLevel: 'silent',
    build: { outDir, emptyOutDir: true },
  })
}, 120_000)

afterAll(() => rmSync(outDir, { recursive: true, force: true }))

/** The HTML file Cloudflare serves for a path: / → index.html, /work/x → work/x.html. */
function htmlFor(pagePath: string) {
  const file = pagePath === '/' ? 'index.html' : `${pagePath.slice(1)}.html`
  return readFileSync(path.join(outDir, file), 'utf8')
}

/** The value of a <meta property="…"> or <meta name="…"> tag. */
function metaValue(html: string, key: string) {
  return html.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)"`))?.[1]
}

/** The build escapes & " < > for HTML; this turns them back, to compare with the plain text. */
function unescape(text: string | undefined) {
  return text?.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
}

describe.each(allPageMeta.map((page) => [page.path, page] as const))('built page %s', (pagePath, page) => {
  test('has its own title, description and link preview tags', () => {
    const html = htmlFor(pagePath)
    expect(unescape(html.match(/<title>(.*?)<\/title>/)?.[1])).toBe(page.title)
    expect(unescape(metaValue(html, 'description'))).toBe(page.description)
    expect(html).toContain(`<link rel="canonical" href="${SITE_URL}${page.path}" />`)
    expect(unescape(metaValue(html, 'og:title'))).toBe(page.title)
    expect(unescape(metaValue(html, 'og:description'))).toBe(page.description)
    expect(metaValue(html, 'og:url')).toBe(SITE_URL + page.path)
    expect(metaValue(html, 'og:image')).toBe(SITE_URL + page.image)
    expect(metaValue(html, 'twitter:card')).toBe('summary_large_image')
    // Exactly one of each, so there's no leftover from index.html.
    expect(html.match(/<title>/g)).toHaveLength(1)
    expect(html.match(/name="description"/g)).toHaveLength(1)
  })

  test('its share image is in the build', () => {
    expect(siteFileExists(page.image, outDir)).toBe(true)
  })

  test('loads the app', () => {
    expect(htmlFor(pagePath)).toMatch(/<script type="module" crossorigin src="\/assets\/[^"]+\.js"><\/script>/)
  })

  test('loads Cloudflare Web Analytics once', () => {
    expect(htmlFor(pagePath).match(/static\.cloudflareinsights\.com\/beacon\.min\.js/g)).toHaveLength(1)
  })
})

test('case study pages are files, not folders (a folder would redirect to an address ending in /)', () => {
  for (const page of allPageMeta.filter((meta) => meta.path !== '/')) {
    expect(siteFileExists(`${page.path}.html`, outDir)).toBe(true)
    expect(siteFileExists(`${page.path}/index.html`, outDir)).toBe(false)
  }
})
