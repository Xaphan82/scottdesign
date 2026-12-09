import type { CSSProperties } from 'react'
import type { Figure } from '../../content/caseStudyTypes'
import './FigureRow.css'

type FigureRowProps = {
  figures: Figure[]
  className?: string
  /** Load right away (for images at the top of the page) instead of when scrolled near. */
  eager?: boolean
}

/**
 * Screenshots side by side, each with an optional caption. On narrow screens they wrap
 * onto separate lines. Each figure's target width comes from the content file.
 */
export function FigureRow({ figures, className, eager = false }: FigureRowProps) {
  return (
    <div className={['figure-row', className].filter(Boolean).join(' ')}>
      {figures.map((figure) => {
        // flex: <grow> <shrink> <basis>: aim for `width`, shrink when space is short.
        const style: CSSProperties = { flex: `${figure.grow ? 1 : 0} 1 ${figure.width}px` }
        return (
          <figure key={figure.image.src + figure.image.alt} className="figure-row__figure" style={style}>
            <img
              src={figure.image.src}
              alt={figure.image.alt}
              width={figure.image.width}
              height={figure.image.height}
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
              className="figure-row__image"
            />
            {figure.caption && <figcaption className="mono figure-row__caption">{figure.caption}</figcaption>}
          </figure>
        )
      })}
    </div>
  )
}
