import { Fragment, type CSSProperties } from 'react'
import type { Figure } from '../../content/caseStudyTypes'
import { ZoomableImage } from '../ZoomableImage'
import './FigureRow.css'

type FigureRowProps = {
  figures: Figure[]
  className?: string
  /** Load right away (for images at the top of the page) instead of when scrolled near. */
  eager?: boolean
  /** row (default): side by side, wrapping on narrow screens. stack: one above the other. */
  layout?: 'row' | 'stack'
  /** A symbol between the figures: `wide` on wide screens (a list is stacked), `narrow` on phones. */
  separator?: { wide: string | string[]; narrow: string }
}

/**
 * Screenshots side by side (or stacked), each with an optional caption. On narrow screens
 * a row wraps onto separate lines. Each figure's target width comes from the content file.
 */
export function FigureRow({ figures, className, eager = false, layout = 'row', separator }: FigureRowProps) {
  const classes = ['figure-row', layout === 'stack' && 'figure-row--stack', className]

  return (
    <div className={classes.filter(Boolean).join(' ')}>
      {figures.map((figure, index) => (
        <Fragment key={figure.image.src + figure.image.alt}>
          {separator && index > 0 && (
            // Decorative: the caption under the row says the same thing in words.
            <span className="figure-row__separator" aria-hidden="true">
              <span className="figure-row__separator-wide">
                {[separator.wide].flat().map((symbol) => (
                  <span key={symbol}>{symbol}</span>
                ))}
              </span>
              <span className="figure-row__separator-narrow">{separator.narrow}</span>
            </span>
          )}
          <FigureView figure={figure} eager={eager} stacked={layout === 'stack'} />
        </Fragment>
      ))}
    </div>
  )
}

function FigureView({ figure, eager, stacked }: { figure: Figure; eager: boolean; stacked: boolean }) {
  // In a row, the figure itself aims for `width`: flex: <grow> <shrink> <basis>.
  // In a stack, the figure spans the full width (so its caption can too) and the image gets `width`.
  const width = typeof figure.width === 'number' ? `${figure.width}px` : figure.width
  const figureStyle: CSSProperties = stacked ? {} : { flex: `${figure.grow ? 1 : 0} 1 ${width}` }

  const imageStyle: CSSProperties = {}
  if (stacked) imageStyle.width = `min(100%, ${width})`
  if (figure.mat) imageStyle.padding = `${figure.mat}px`
  if (figure.cropHeight) {
    // Read by FigureRow.css, which only crops on wide screens.
    Object.assign(imageStyle, { '--crop-height': `${figure.cropHeight}px` })
  }

  const imageClasses = [
    'figure-row__image',
    figure.cropHeight && 'figure-row__image--cropped',
    figure.bare && 'figure-row__image--bare',
  ]

  return (
    <figure className="figure-row__figure" style={figureStyle}>
      {/* Click or tap to see it larger, with the same caption. */}
      <ZoomableImage
        image={figure.image}
        caption={figure.title ? { title: figure.title, text: figure.caption } : { text: figure.caption }}
        eager={eager}
        className={imageClasses.filter(Boolean).join(' ')}
        style={imageStyle}
      />
      {figure.title ? (
        <figcaption className="figure-row__titled-caption">
          <span className="figure-row__title">{figure.title}</span>
          {figure.caption && <span className="figure-row__text">{figure.caption}</span>}
        </figcaption>
      ) : (
        figure.caption && <figcaption className="mono figure-row__caption">{figure.caption}</figcaption>
      )}
    </figure>
  )
}
