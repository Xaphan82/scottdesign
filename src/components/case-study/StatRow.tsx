import type { CSSProperties } from 'react'
import type { Stat } from '../../content/caseStudyTypes'
import './StatRow.css'

/** A row of big orange numbers, each with a mono label under it. Wraps on narrow screens. */
type StatRowProps = {
  stats: Stat[]
  className?: string
  /** Each stat is at least this wide, in px (otherwise 180, or 140 on phones). */
  minWidth?: number
}

export function StatRow({ stats, className, minWidth }: StatRowProps) {
  const style = minWidth ? ({ '--stat-min-width': `${minWidth}px` } as CSSProperties) : undefined

  return (
    <div className={['stat-row', className].filter(Boolean).join(' ')} style={style}>
      {stats.map((stat) => (
        <div key={stat.label} className="stat-row__stat">
          <p className="stat-row__value">{stat.value}</p>
          <p className="mono stat-row__label">{stat.label}</p>
        </div>
      ))}
    </div>
  )
}
