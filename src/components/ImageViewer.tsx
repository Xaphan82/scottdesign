import { useEffect, useRef, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import type { ImageInfo } from '../content/projects'
import './ImageViewer.css'

/** Text under the enlarged image: a mono caption, or a short title with a sentence. */
export type ViewerCaption = { title?: string; text?: string }

type ImageViewerProps = {
  image: ImageInfo
  caption?: ViewerCaption
  onClose: () => void
}

/**
 * The enlarged view: the image as big as the window allows (never bigger than the file itself),
 * on a dark overlay, with its caption and a close button.
 *
 * Built on the browser's own <dialog> element. Opened with showModal(), it handles the hard
 * parts the same way on every platform: the rest of the page can't be clicked or tabbed to,
 * Esc closes it, and screen readers treat it as a separate window.
 *
 * It closes with the X button, Esc, or a click/tap on the dark area around the image.
 * The parent removes it from the page when onClose is called.
 */
export function ImageViewer({ image, caption, onClose }: ImageViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  // Open as a modal as soon as it's on the page. Focus moves to the close button,
  // the first thing in it that can take focus.
  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  function closeOnOutsideClick(event: MouseEvent<HTMLElement>) {
    // Only the dark area counts: the click landed on the dialog or the figure itself,
    // not on the image, its caption or the close button.
    if (event.target === event.currentTarget || event.target === event.currentTarget.firstElementChild) {
      dialogRef.current?.close()
    }
  }

  const hasCaption = Boolean(caption?.title || caption?.text)

  // createPortal puts the viewer at the end of <body>, outside the card or figure it came from,
  // so their styles (e.g. "every img in a card is 100% wide") can't change how it looks.
  return createPortal(
    <dialog
      ref={dialogRef}
      className="image-viewer"
      aria-label={image.alt}
      // Fires after any kind of closing: X button, Esc or outside click.
      onClose={onClose}
      onClick={closeOnOutsideClick}
    >
      <figure className="image-viewer__figure">
        <img className="image-viewer__image" src={image.src} alt={image.alt} width={image.width} height={image.height} />
        {hasCaption && (
          <figcaption className="image-viewer__caption">
            {caption?.title && <span className="image-viewer__title">{caption.title}</span>}
            {caption?.text && <span className={caption.title ? undefined : 'mono'}>{caption.text}</span>}
          </figcaption>
        )}
      </figure>
      <button type="button" className="image-viewer__close" aria-label="Close" onClick={() => dialogRef.current?.close()}>
        <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      </button>
    </dialog>,
    document.body,
  )
}
