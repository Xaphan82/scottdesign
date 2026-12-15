import type { CSSProperties } from 'react'
import './Charts.css'

type Point = { value: number; label: string; detail?: string }

/** Puts a number into a CSS variable, as a percent of the chart's width. */
const at = (name: string, percent: number) => ({ [name]: `${percent}%` }) as CSSProperties

/**
 * A scale (0–100 unless `scale` says otherwise) with a score moving from one value to another,
 * plus a reference mark. Optional: a title above it, the overall change (e.g. (+33%)) beside the
 * new score, and shaded bands behind the line (e.g. letter grades).
 * The pieces are positioned in percent, so the chart stretches with the page.
 * Screen readers get one sentence (`description`) instead of the separate pieces.
 */
export function ScoreChart({
  title,
  description,
  from,
  to,
  reference,
  change,
  scale = { min: 0, max: 100 },
  bands = [],
}: {
  title?: string
  description: string
  from: Point
  to: Point
  reference: Point
  change?: string
  scale?: { min: number; max: number }
  bands?: { label: string; from: number; to: number }[]
}) {
  /** Where a score sits, as a percent of the chart's width (kept inside the chart). */
  const pos = (value: number) => {
    const percent = ((value - scale.min) / (scale.max - scale.min)) * 100
    return Math.min(100, Math.max(0, percent))
  }

  return (
    <div className="score-chart-block">
      {title && <p className="mono score-chart__title">{title}</p>}
      <div className="score-chart" role="img" aria-label={description}>
        {/* Bands go first so everything else is drawn on top of them. */}
        {bands.map((band, i) => (
          <div
            key={band.label}
            // Every other band is shaded, so neighbors are easy to tell apart.
            className={`score-chart__band${i % 2 === 0 ? ' score-chart__band--shaded' : ''}`}
            style={{ ...at('--from', pos(band.from)), ...at('--to', pos(band.to)) }}
          >
            <span className="mono score-chart__band-label">{band.label}</span>
          </div>
        ))}
        <div className="score-chart__track" />
        <div
          className="score-chart__range"
          style={{ ...at('--from', pos(from.value)), ...at('--to', pos(to.value)) }}
        />
        <div className="score-chart__marker score-chart__marker--from" style={at('--at', pos(from.value))} />
        <div className="score-chart__marker score-chart__marker--to" style={at('--at', pos(to.value))} />
        <div className="score-chart__tick" style={at('--at', pos(reference.value))} />

        <div className="score-chart__label score-chart__label--from" style={at('--at', pos(from.value))}>
          <p className="score-chart__value">{from.value}</p>
          <Caption point={from} />
        </div>
        <div className="score-chart__label score-chart__label--to" style={at('--at', pos(to.value))}>
          <p className="score-chart__value">
            {to.value}
            {change && <span className="score-chart__change">{change}</span>}
          </p>
          <Caption point={to} />
        </div>
        <p className="mono score-chart__axis score-chart__axis--reference" style={at('--at', pos(reference.value))}>
          {reference.label}
        </p>
        <p className="mono score-chart__axis score-chart__axis--min">{scale.min}</p>
        <p className="mono score-chart__axis score-chart__axis--max">{scale.max}</p>
      </div>
    </div>
  )
}

/** The date, with the detail (e.g. "D Grade") on a second line below it (see Charts.css). */
function Caption({ point }: { point: Point }) {
  return (
    <p className="mono score-chart__caption">
      {point.label}
      {point.detail && <span className="score-chart__detail">{point.detail}</span>}
    </p>
  )
}

/**
 * Before/after ratings out of 10, one row each: label, two overlapping bars, then the numbers.
 * The bars are decorative (hidden from screen readers); the numbers carry the same information.
 */
export function Ratings({
  title,
  rows,
  legend,
}: {
  title: string
  rows: { label: string; before: number; after: number }[]
  legend: { before: string; after: string }
}) {
  return (
    <div className="ratings">
      <p className="mono ratings__title">{title}</p>
      {rows.map((row) => (
        <div key={row.label} className="ratings__row">
          <span className="ratings__label">{row.label}</span>
          <div className="ratings__bar" aria-hidden="true">
            {/* The longer "after" bar is drawn first, so the "before" bar sits on top of it. */}
            <div className="ratings__fill ratings__fill--after" style={{ width: `${row.after * 10}%` }} />
            <div className="ratings__fill ratings__fill--before" style={{ width: `${row.before * 10}%` }} />
          </div>
          <span className="mono ratings__values">
            <span className="ratings__before">{row.before}</span> → {row.after}
          </span>
        </div>
      ))}
      <p className="mono ratings__legend">
        <span className="ratings__swatch ratings__swatch--before" aria-hidden="true" />
        {legend.before}
        {'\u00a0\u00a0 '}
        <span className="ratings__swatch ratings__swatch--after" aria-hidden="true" />
        {legend.after}
      </p>
    </div>
  )
}
