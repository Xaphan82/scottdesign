import react from '@vitejs/plugin-react'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import type { Plugin } from 'vite'
// vitest/config's defineConfig is Vite's, plus the `test` settings below.
import { defineConfig } from 'vitest/config'
import { allPageMeta, homePageMeta, SITE_URL, type PageMeta } from './src/content/pageMeta.ts'

/*
 * Link previews (what LinkedIn, Slack, iMessage and others show when someone shares a link).
 *
 * Those services read the page's HTML file and don't run JavaScript, so the React app setting
 * the title is too late for them. This plugin writes the tags into the HTML at build time:
 * - index.html gets the home page's tags.
 * - Each case study gets its own copy, dist/work/<slug>.html, with that page's tags.
 *   Cloudflare serves /work/playbuilder from work/playbuilder.html (no redirect), and the
 *   React app inside it then loads as usual.
 * The titles and images come from src/content/pageMeta.ts, the same place the pages use.
 */

// The tags sit between these two comments, so the build can swap them per page.
const START = '<!-- page-meta -->'
const END = '<!-- /page-meta -->'

/** Makes text safe to put inside an HTML attribute or element. */
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function metaTags(page: PageMeta): string {
  const url = SITE_URL + page.path
  const image = SITE_URL + page.image
  const tags = [
    `<title>${escapeHtml(page.title)}</title>`,
    `<meta name="description" content="${escapeHtml(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Scott Andersen" />`,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="627" />`,
    `<meta property="og:image:alt" content="${escapeHtml(page.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ]
  return [START, ...tags, END].join('\n    ')
}

function linkPreviews(): Plugin {
  let outDir = 'dist'
  let isBuild = false
  return {
    name: 'link-previews',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
      isBuild = config.command === 'build'
    },
    // Replaces the placeholder title and description in index.html with the home page's tags.
    transformIndexHtml(html) {
      return html
        .replace(/<meta\s+name="description"[^>]*>\s*/, '')
        .replace(/<title>[\s\S]*?<\/title>/, metaTags(homePageMeta))
    },
    // After the build, writes one HTML file per case study.
    async closeBundle() {
      if (!isBuild) return // the dev server has no dist folder to write to
      const indexHtml = await readFile(path.join(outDir, 'index.html'), 'utf8')
      const block = new RegExp(`${START}[\\s\\S]*?${END}`)
      for (const page of allPageMeta) {
        if (page === homePageMeta) continue
        const file = path.join(outDir, `${page.path.slice(1)}.html`)
        await mkdir(path.dirname(file), { recursive: true })
        await writeFile(file, indexHtml.replace(block, metaTags(page)))
      }
    },
  }
}

/*
 * Cloudflare Web Analytics: counts real visitors (people whose browser runs the page), without
 * cookies. Added only to built pages (`apply: 'build'`), so browsing the local dev server isn't
 * counted. The token isn't a secret: it only tells Cloudflare which site the visit belongs to.
 * Visits show in the Cloudflare dashboard under Analytics & Logs → Web Analytics.
 */
const WEB_ANALYTICS_TOKEN = '189e71acd1ed4e93b2105f51a23b3a25'

function webAnalytics(): Plugin {
  return {
    name: 'web-analytics',
    apply: 'build',
    transformIndexHtml() {
      return [
        {
          tag: 'script',
          attrs: {
            type: 'module',
            src: 'https://static.cloudflareinsights.com/beacon.min.js',
            'data-cf-beacon': JSON.stringify({ token: WEB_ANALYTICS_TOKEN }),
          },
          injectTo: 'body',
        },
      ]
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), linkPreviews(), webAnalytics()],
  // Tests (npm test). They run in jsdom, a simulated browser, so pages can be drawn and clicked.
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./src/test/setup.ts'],
  },
})
