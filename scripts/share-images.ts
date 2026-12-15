/*
 * Draws the link preview ("share") images in public/og/ from the site's own text.
 *
 *   npm run share-images                  redraw all five into public/og/
 *   npm run share-images -- --out <dir>   draw them somewhere else, to look before replacing
 *
 * These are the pictures LinkedIn, Slack and texts show when someone shares a page
 * (1200×627, LinkedIn's size). Each one is an HTML page drawn by headless Chrome and saved
 * as a PNG, so it uses the site's fonts and colors.
 *
 * Run it when preparing a release, after any change to the hero headline, a project's
 * headline, name or company, or a project's card image. It needs Google Chrome or Microsoft
 * Edge installed (set CHROME_PATH if it isn't found). It runs on your computer only;
 * the build and tests don't use it.
 */
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { caseStudyLabels } from '../src/content/caseStudyLabels.ts'
import { hero } from '../src/content/home.ts'
import { allPageMeta, SITE_URL, type PageMeta } from '../src/content/pageMeta.ts'
import { getProject, type Project } from '../src/content/projects/index.ts'
import { site } from '../src/content/site.ts'

const ROOT = path.resolve(import.meta.dirname, '..')
const WIDTH = 1200
const HEIGHT = 627

// ---------- Where to save ----------
const outArg = process.argv.indexOf('--out')
const OUT_DIR = outArg > -1 ? path.resolve(process.argv[outArg + 1]) : path.join(ROOT, 'public')

// ---------- The pictures, as HTML ----------

/** "scottdesign.info", from the site's address. */
const domain = new URL(SITE_URL).host

/** Makes text safe to put inside HTML. */
function esc(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/** Shared page setup: fonts, colors and the text column on the left. Values match src/index.css. */
const STYLE = `
  @font-face { font-family: 'Inter Tight'; font-weight: 400; src: url(/fonts/inter-tight-400.woff2); }
  @font-face { font-family: 'Inter Tight'; font-weight: 500; src: url(/fonts/inter-tight-500.woff2); }
  @font-face { font-family: 'JetBrains Mono'; font-weight: 400; src: url(/fonts/jetbrains-mono-400.woff2); }
  * { box-sizing: border-box; margin: 0; }
  body {
    width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; position: relative;
    background: #f1f1ee; color: #1a1a1a; font-family: 'Inter Tight';
    -webkit-font-smoothing: antialiased;
  }
  .mono { font-family: 'JetBrains Mono'; font-size: 22px; letter-spacing: 0.02em; }
  .top { position: absolute; left: 72px; top: 64px; }
  .label { color: #c2410c; }
  .status { color: #1a1a1a; display: flex; align-items: center; gap: 14px; }
  .status::before { content: ''; width: 10px; height: 10px; border-radius: 50%; background: #16a34a; }
  .name { position: absolute; left: 72px; top: 122px; font-size: 30px; font-weight: 500; letter-spacing: -0.02em; }
  .name span { color: #8a8a85; font-weight: 400; }
  .headline { position: absolute; left: 72px; top: 180px; font-weight: 500; letter-spacing: -0.035em; }
  .headline .soft { color: #8a8a85; }
  .footer { position: absolute; left: 72px; top: 520px; color: #55554f; }
  .shot { position: absolute; left: 680px; top: 50%; transform: translateY(-50%); display: block; }
  .shot--bleed { width: 620px; }
  /* A white UI screenshot: a 20px white mat inside a thin border, like the home page card. */
  .shot--matted { width: 559px; padding: 20px; background: #fff; border: 1px solid #dadad5; border-radius: 8px; }
`

function page(body: string): string {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${STYLE}</style></head><body>${body}</body></html>`
}

/** Home: status line, name and role, the hero headline with its gray middle, the domain. */
function homeHtml(): string {
  const { before, highlight, after } = hero.headline
  return page(`
    <p class="mono top status">${esc(hero.status)}</p>
    <p class="name">${esc(site.name)} <span>/ ${esc(site.role)}</span></p>
    <h1 class="headline" style="font-size: 74px; line-height: 76px; width: 1000px;">
      ${esc(before)}<span class="soft">${esc(highlight)}</span>${esc(after)}
    </h1>
    <p class="mono footer">${esc(domain)}</p>`)
}

/** Case study: label, project / company, headline, name and domain, and the card image on the right. */
function caseStudyHtml(project: Project): string {
  const image = project.card.image
  return page(`
    <p class="mono top label">${esc(caseStudyLabels.shareImage)}</p>
    <p class="name">${esc(project.name)} <span>/ ${esc(project.company)}</span></p>
    <h1 class="headline" style="font-size: 55px; line-height: 58px; width: 560px;">${esc(project.card.headline)}</h1>
    <p class="mono footer">${esc(site.name)} · ${esc(domain)}</p>
    <img class="shot shot--${project.card.imageStyle}" src="${image.src}" alt="">`)
}

function htmlFor(meta: PageMeta): string {
  if (meta.path === '/') return homeHtml()
  const project = getProject(meta.path.split('/').pop())
  if (!project) throw new Error(`No project for ${meta.path}`)
  return caseStudyHtml(project)
}

// ---------- A tiny web server, so Chrome can load the pages, fonts and images ----------

const fontFiles: Record<string, string> = {
  '/fonts/inter-tight-400.woff2': 'node_modules/@fontsource/inter-tight/files/inter-tight-latin-400-normal.woff2',
  '/fonts/inter-tight-500.woff2': 'node_modules/@fontsource/inter-tight/files/inter-tight-latin-500-normal.woff2',
  '/fonts/jetbrains-mono-400.woff2': 'node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2',
}
const pages = new Map(allPageMeta.map((meta) => [`/draw${meta.path === '/' ? '/home' : meta.path}`, meta]))

const server = createServer((request, response) => {
  const url = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname)
  const meta = pages.get(url)
  const file = fontFiles[url] ?? path.join('public', url)
  if (meta) {
    response.writeHead(200, { 'content-type': 'text/html' })
    response.end(htmlFor(meta))
  } else if (existsSync(path.join(ROOT, file))) {
    response.writeHead(200)
    response.end(readFileSync(path.join(ROOT, file)))
  } else {
    response.writeHead(404)
    response.end()
  }
})
await new Promise<void>((resolve) => server.listen(0, resolve))
const serverPort = (server.address() as { port: number }).port

// ---------- Headless Chrome, driven through its DevTools connection ----------

function findChrome(): string {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ]
  const found = candidates.find((candidate) => candidate && existsSync(candidate))
  if (!found) throw new Error('Chrome or Edge not found. Set CHROME_PATH to its location.')
  return found
}

const profileDir = path.join(tmpdir(), `share-images-${process.pid}`)
const debugPort = 9400 + (process.pid % 500)
const chrome = spawn(
  findChrome(),
  ['--headless=new', `--remote-debugging-port=${debugPort}`, '--no-first-run', '--hide-scrollbars', `--user-data-dir=${profileDir}`, 'about:blank'],
  { stdio: 'ignore' },
)

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Waits for Chrome to start, then connects to its open tab. */
async function connect(): Promise<WebSocket> {
  for (let attempt = 0; attempt < 50; attempt++) {
    try {
      const targets = (await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json()) as { type: string; webSocketDebuggerUrl: string }[]
      const tab = targets.find((target) => target.type === 'page')
      if (tab) {
        const socket = new WebSocket(tab.webSocketDebuggerUrl)
        await new Promise((resolve) => socket.addEventListener('open', resolve))
        return socket
      }
    } catch {
      // Not started yet.
    }
    await sleep(200)
  }
  throw new Error('Could not connect to Chrome.')
}

const socket = await connect()
let nextId = 0
const waiting = new Map<number, (result: Record<string, unknown>) => void>()
socket.addEventListener('message', (event) => {
  const message = JSON.parse(String(event.data))
  waiting.get(message.id)?.(message.result ?? {})
  waiting.delete(message.id)
})
/** Sends one DevTools command and waits for its answer. */
function send(method: string, params: object = {}): Promise<Record<string, unknown>> {
  const id = ++nextId
  return new Promise((resolve) => {
    waiting.set(id, resolve)
    socket.send(JSON.stringify({ id, method, params }))
  })
}

// ---------- Draw each page and save it ----------

try {
  await send('Emulation.setDeviceMetricsOverride', { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false })
  for (const [drawPath, meta] of pages) {
    await send('Page.navigate', { url: `http://127.0.0.1:${serverPort}${drawPath}` })
    // Wait until the fonts and the image have loaded.
    await send('Runtime.evaluate', {
      expression: `new Promise(async (done) => {
        while (document.readyState !== 'complete') await new Promise((r) => setTimeout(r, 50))
        await document.fonts.ready
        await Promise.all([...document.images].map((image) => image.decode()))
        done(true)
      })`,
      awaitPromise: true,
    })
    const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT, scale: 1 } })
    const file = path.join(OUT_DIR, meta.image)
    mkdirSync(path.dirname(file), { recursive: true })
    writeFileSync(file, Buffer.from(String(shot.data), 'base64'))
    console.log(`Saved ${path.relative(ROOT, file)}`)
  }
} finally {
  socket.close()
  chrome.kill()
  server.close()
  await sleep(300)
  rmSync(profileDir, { recursive: true, force: true })
}
