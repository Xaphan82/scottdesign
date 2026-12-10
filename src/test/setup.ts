/*
 * Runs before every test file.
 *
 * jsdom (the simulated browser the tests use) leaves out a few browser features the site
 * relies on. Simple stand-ins are added here so the components run as they would in a browser.
 * Tests that run in plain Node instead (build.test.ts) have no window, so this part is skipped.
 */
import '@testing-library/jest-dom/vitest' // adds checks like expect(el).toBeVisible()
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

if (typeof window !== 'undefined') {
  // Media queries ("is this a phone?", "reduce motion?") always answer "no".
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList

  // jsdom has the <dialog> element but can't open it as a modal. This stand-in does the parts
  // the image viewer relies on: open, move focus inside, close on Esc, and fire "close".
  HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
    this.setAttribute('open', '')
    this.querySelector<HTMLElement>('button, [href], [tabindex]')?.focus()
    this.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') this.close()
    })
  }
  HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) {
    if (!this.hasAttribute('open')) return
    this.removeAttribute('open')
    this.dispatchEvent(new Event('close'))
  }

  // jsdom doesn't measure anything, so ResizeObserver is missing. This one reports once,
  // right away, like a browser does when it starts watching. jsdom says every element is
  // 0px wide, so images aren't enlargeable unless a test sets a size (see ZoomableImage.test.tsx).
  window.ResizeObserver = class {
    private callback: ResizeObserverCallback
    constructor(callback: ResizeObserverCallback) {
      this.callback = callback
    }
    observe(target: Element) {
      this.callback([{ target } as ResizeObserverEntry], this)
    }
    unobserve() {}
    disconnect() {}
  }

  // Scrolling does nothing in jsdom. These record the calls so tests can check them.
  Element.prototype.scrollIntoView = vi.fn()
  window.scrollTo = vi.fn() as typeof window.scrollTo

  afterEach(() => {
    // Remove what the last test drew, so each test starts with an empty page.
    cleanup()
    vi.mocked(Element.prototype.scrollIntoView).mockClear()
  })
}
