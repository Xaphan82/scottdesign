import type { CSSProperties } from 'react'
import './Charts.css'

type Point = { value: number; label: string; detail?: string }

/** Puts a number into a CSS variable, as a percent of the chart's width. */
const at = (name: string, percent: number) => ({ [name]: `${percent}%` }) as CSSProperties

/**
 * A 0–100 scale with a score moving from one value to another, plus a reference mark.
 * The pieces are positioned in percent, so the chart stretches with the page.
 * Screen readers get one sentence (`description`) instead of the separate pieces.
 */
export function ScoreChart({
  description,
  from,
  to,
  reference,
}: {
  description: string
  from: Point
  to: Point
  reference: Point
}) {
  return (
    <div className="score-chart" role="img" aria-label={description}>
      <div className="score-chart__track" />
      <div className="score-chart__range" style={{ ...at('--from', from.value), ...at('--to', to.value) }} />
      <div className="score-chart__marker score-chart__marker--from" style={at('--at', from.value)} />
      <div className="score-chart__marker score-chart__marker--to" style={at('--at', to.value)} />
      <div className="score-chart__tick" style={at('--at', reference.value)} />

      <div className="score-chart__label score-chart__label--from" style={at('--at', from.value)}>
        <p className="score-chart__value">{from.value}</p>
        <Caption point={from} />
      </div>
      <div className="score-chart__label score-chart__label--to" style={at('--at', to.value)}>
        <p className="score-chart__value">{to.value}</p>
        <Caption point={to} />
      </div>
      <p className="mono score-chart__axis score-chart__axis--reference" style={at('--at', reference.value)}>
        {reference.label}
      </p>
      <p className="mono score-chart__axis score-chart__axis--min">0</p>
      <p className="mono score-chart__axis score-chart__axis--max">100</p>
    </div>
  )
}

/**
 * "Sept 2023 · D Grade" on one line. On phones the dot is hidden and the detail moves to a
 * second line (see Charts.css), because there isn't room beside the marker for both.
 */
function Caption({ point }: { point: Point }) {
  return (
    <p className="mono score-chart__caption">
      {point.label}
      {point.detail && (
        <>
          <span className="score-chart__dot"> · </span>
          <span className="score-chart__detail">{point.detail}</span>
        </>
      )}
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
