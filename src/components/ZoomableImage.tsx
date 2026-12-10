import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import type { ImageInfo } from '../content/projects'
import { ImageViewer, type ViewerCaption } from './ImageViewer'

type ZoomableImageProps = {
  image: ImageInfo
  /** Shown under the image in the enlarged view. */
  caption?: ViewerCaption
  className?: string
  style?: CSSProperties
  /** Load right away (for images at the top of the page) instead of when scrolled near. */
  eager?: boolean
}

/**
 * How much bigger the image file must be than the image on screen before enlarging is offered.
 * 1.2 = the file is at least 20% wider. Below that, the enlarged view would look about the same.
 */
const MIN_GAIN = 1.2

/**
 * An image that opens larger in a viewer when clicked or tapped (or Enter/Space from the keyboard).
 *
 * It only offers this when the enlarged view would show more: the file is noticeably bigger than
 * the image on screen, or the page crops part of it. That's checked again whenever the image
 * changes size, so the same image can be enlargeable on a phone (where it's shrunk) but not on a
 * desktop (where it's already at full size).
 *
 * While enlarging is offered, the <img> itself acts as the button (role="button", in the tab order).
 * That keeps the page layout exactly as it was: no extra wrapper element around the image.
 */
export function ZoomableImage({ image, caption, className, style, eager = false }: ZoomableImageProps) {
  const imageRef = useRef<HTMLImageElement>(null)
  const zoomable = useWorthEnlarging(imageRef, image)
  const [open, setOpen] = useState(false)

  function close() {
    setOpen(false)
    // Put focus back on the image, so keyboard users continue from where they were.
    imageRef.current?.focus({ preventScroll: true })
  }

  function handleKeyDown(event: KeyboardEvent<HTMLImageElement>) {
    // Real buttons respond to Enter and Space; this does the same.
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault() // stops Space from scrolling the page
      setOpen(true)
    }
  }

  const classes = [className, zoomable && 'zoomable-image'].filter(Boolean).join(' ')

  return (
    <>
      <img
        ref={imageRef}
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={eager ? 'eager' : 'lazy'}
        // Images at the top of the page are the first thing people see: fetch them before anything else.
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
        className={classes || undefined}
        style={style}
        // Only while enlarging is offered; otherwise it's a plain image.
        {...(zoomable && {
          role: 'button',
          tabIndex: 0,
          'aria-label': `Enlarge image: ${image.alt}`,
          'aria-haspopup': 'dialog' as const,
          onClick: () => setOpen(true),
          onKeyDown: handleKeyDown,
        })}
      />
      {open && <ImageViewer image={image} caption={caption} onClose={close} />}
    </>
  )
}

/**
 * Watches the image's size on screen and answers: would enlarging it show more?
 * Yes when the file is at least MIN_GAIN times wider than shown, or when the page crops it
 * (shown noticeably shorter than its real shape).
 */
function useWorthEnlarging(imageRef: React.RefObject<HTMLImageElement | null>, image: ImageInfo) {
  const [worth, setWorth] = useState(false)

  useEffect(() => {
    const element = imageRef.current
    // ResizeObserver tells us the image's size when it first appears and whenever it changes
    // (window resized, phone turned, a hidden panel opened). It exists in every current browser.
    if (!element || typeof ResizeObserver === 'undefined') return

    const observer = new ResizeObserver(() => {
      const shownWidth = element.clientWidth
      const shownHeight = element.clientHeight
      if (shownWidth === 0) {
        // Hidden (e.g. the desktop-only image on a phone, or a closed Quick look panel).
        setWorth(false)
        return
      }
      const fullShapeHeight = (shownWidth * image.height) / image.width
      const isCropped = shownHeight < fullShapeHeight * 0.9
      setWorth(image.width >= shownWidth * MIN_GAIN || isCropped)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [imageRef, image.width, image.height])

  return worth
}
