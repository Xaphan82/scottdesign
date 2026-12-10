import type { ReactNode } from 'react'
import './NewTabLink.css'

type NewTabLinkProps = {
  href: string
  children: ReactNode
  /** What screen readers say, e.g. "Resume (PDF, opens in a new tab)". */
  label: string
  /** Extra classes for the link's look in each place (header, menu, footer). */
  className?: string
  /** Runs when the link is clicked, e.g. to close the mobile menu. */
  onClick?: () => void
}

/**
 * A link that opens in a new tab, followed by an orange ↗ arrow (Resume, LinkedIn).
 * The arrow is sized to the capital letters and its bottom sits on the text baseline.
 */
export function NewTabLink({ href, children, label, className, onClick }: NewTabLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-label={label}
      className={['new-tab-link', className].filter(Boolean).join(' ')}
      onClick={onClick}
    >
      {children}
      <svg
        className="new-tab-link__icon"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 22L22 2M8 2h14v14" />
      </svg>
    </a>
  )
}
