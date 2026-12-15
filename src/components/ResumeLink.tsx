import { linkText, site } from '../content/site'
import { NewTabLink } from './NewTabLink'

type ResumeLinkProps = {
  /** Extra classes for the link's look in each place (header, menu, footer). */
  className?: string
  /** Runs when the link is clicked, e.g. to close the mobile menu. */
  onClick?: () => void
}

/** "Resume ↗": opens the PDF in a new tab. */
export function ResumeLink({ className, onClick }: ResumeLinkProps) {
  return (
    <NewTabLink href={site.resumeUrl} label={linkText.resumeLabel} className={className} onClick={onClick}>
      {linkText.resume}
    </NewTabLink>
  )
}
