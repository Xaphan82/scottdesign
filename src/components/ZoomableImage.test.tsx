import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, test } from 'vitest'
import type { ImageInfo } from '../content/projects'
import { ZoomableImage } from './ZoomableImage'

// A 2000×1000 image file.
const image: ImageInfo = { src: '/images/test/wide.webp', alt: 'A wide test screenshot', width: 2000, height: 1000 }

/**
 * jsdom doesn't lay anything out, so every image measures 0×0. This pretends images are
 * shown at the given size on screen (set before drawing, since the size is read on first render).
 */
function showImagesAt(width: number, height: number) {
  Object.defineProperty(HTMLImageElement.prototype, 'clientWidth', { configurable: true, get: () => width })
  Object.defineProperty(HTMLImageElement.prototype, 'clientHeight', { configurable: true, get: () => height })
}

afterEach(() => {
  // Back to jsdom's own 0×0, so other test files aren't affected.
  Reflect.deleteProperty(HTMLImageElement.prototype, 'clientWidth')
  Reflect.deleteProperty(HTMLImageElement.prototype, 'clientHeight')
})

/** Draws the image shown at 800×400 (the file is 2.5 times wider), so it can be enlarged. */
function renderEnlargeable() {
  showImagesAt(800, 400)
  const user = userEvent.setup()
  render(<ZoomableImage image={image} caption={{ text: 'Before: the old screen' }} />)
  return { user, trigger: screen.getByRole('button', { name: `Enlarge image: ${image.alt}` }) }
}

describe('zoomable image', () => {
  test('a click opens the image larger, with its caption, and focus on Close', async () => {
    const { user, trigger } = renderEnlargeable()
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog')

    await user.click(trigger)
    const viewer = screen.getByRole('dialog', { name: image.alt })
    expect(viewer).toHaveAttribute('open')
    expect(within(viewer).getByRole('img', { name: image.alt })).toHaveAttribute('src', image.src)
    expect(viewer).toHaveTextContent('Before: the old screen')
    expect(within(viewer).getByRole('button', { name: 'Close' })).toHaveFocus()
  })

  test('Enter opens it from the keyboard; Esc closes it and focus goes back to the image', async () => {
    const { user, trigger } = renderEnlargeable()
    trigger.focus()

    await user.keyboard('{Enter}')
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  test('Space opens it too', async () => {
    const { user, trigger } = renderEnlargeable()
    trigger.focus()
    await user.keyboard(' ')
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  test('the X button closes it', async () => {
    const { user, trigger } = renderEnlargeable()
    await user.click(trigger)
    await user.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  test('a click on the dark area closes it; a click on the image does not', async () => {
    const { user, trigger } = renderEnlargeable()
    await user.click(trigger)
    const viewer = screen.getByRole('dialog')

    await user.click(within(viewer).getByRole('img'))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    await user.click(viewer)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  test('an image already shown at full size is a plain image, not a button', () => {
    showImagesAt(2000, 1000)
    render(<ZoomableImage image={image} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.getByRole('img', { name: image.alt })).not.toHaveAttribute('tabindex')
  })

  test('a cropped image can be enlarged even at full width, to show the whole picture', () => {
    showImagesAt(1900, 500) // full shape at this width would be 950px tall
    render(<ZoomableImage image={image} />)
    expect(screen.getByRole('button', { name: `Enlarge image: ${image.alt}` })).toBeInTheDocument()
  })

  test('a hidden image (0px wide) is not a button', () => {
    showImagesAt(0, 0)
    render(<ZoomableImage image={image} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
