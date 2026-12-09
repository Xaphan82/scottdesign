import { site } from '../content/site'
import './ResumeLink.css'

type ResumeLinkProps = {
  /** Extra classes for the link's look in each place (header, menu, footer). */
  className?: string
  /** Runs when the link is clicked, e.g. to close the mobile menu. */
  onClick?: () => void
}

/**
 * "Resume ↗": opens the PDF in a new tab.
 * The arrow is sized to the capital letters and its bottom sits on the text baseline.
 */
export function ResumeLink({ className, onClick }: ResumeLinkProps) {
  return (
    <a
      href={site.resumeUrl}
      target="_blank"
      rel="noopener"
      aria-label="Resume (PDF, opens in a new tab)"
      className={['resume-link', className].filter(Boolean).join(' ')}
      onClick={onClick}
    >
      Resume
      <svg
        className="resume-link__icon"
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
