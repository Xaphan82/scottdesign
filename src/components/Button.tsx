import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import './Button.css'

/**
 * Primary button: solid orange. It's a link to another page, so it's an <a> (via
 * React Router's <Link>) that looks like a button. The arrow nudges right on hover.
 */
export function PrimaryButtonLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="button button--primary">
      {children}
      <span className="button__arrow" aria-hidden="true">
        →
      </span>
    </Link>
  )
}

type SecondaryButtonProps = {
  children: ReactNode
  onClick: () => void
  /** Pass these for a button that shows and hides another element. */
  expanded?: boolean
  controls?: string
}

/** Secondary button: transparent with a dark outline; orange on hover. */
export function SecondaryButton({ children, onClick, expanded, controls }: SecondaryButtonProps) {
  return (
    <button
      type="button"
      className="button button--secondary"
      onClick={onClick}
      aria-expanded={expanded}
      aria-controls={controls}
    >
      {children}
    </button>
  )
}
