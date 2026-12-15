import { linkText, site } from '../content/site'
import { CopyEmailButton } from './CopyEmailButton'
import { NewTabLink } from './NewTabLink'
import { ResumeLink } from './ResumeLink'
import './ContactLinks.css'

/**
 * Email (with copy button), LinkedIn and Resume links. Used in the home hero and the footer.
 * Side by side on desktop; stacked rows of equal height on phones.
 * The text size comes from the parent (16px in the hero, 18–20px in the footer).
 */
export function ContactLinks({ className }: { className?: string }) {
  return (
    <div className={['contact-links', className].filter(Boolean).join(' ')}>
      <span className="contact-links__row contact-links__email">
        <a href={`mailto:${site.email}`} className="text-link text-link--accent">
          {site.email}
        </a>
        <CopyEmailButton />
      </span>
      <span className="contact-links__row">
        <NewTabLink href={site.linkedInUrl} label={linkText.linkedInLabel} className="text-link">
          {linkText.linkedIn}
        </NewTabLink>
      </span>
      <span className="contact-links__row">
        <ResumeLink className="text-link" />
      </span>
    </div>
  )
}
