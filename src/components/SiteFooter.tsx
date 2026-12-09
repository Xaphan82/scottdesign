import { anchors, footer, site } from '../content/site'
import { CopyEmailButton } from './CopyEmailButton'
import { ResumeLink } from './ResumeLink'
import './SiteFooter.css'

/**
 * Contact footer on every page. "Get in touch" in the header scrolls here (id="contact").
 */
export function SiteFooter() {
  return (
    <footer id={anchors.contact} className="site-footer">
      <p className="mono site-footer__label">{footer.label}</p>
      <p className="site-footer__headline">{footer.headline}</p>

      {/* Side by side on desktop; stacked rows of equal height on phones. */}
      <div className="site-footer__links">
        <span className="site-footer__link-row site-footer__email">
          <a href={`mailto:${site.email}`} className="text-link text-link--accent">
            {site.email}
          </a>
          <CopyEmailButton />
        </span>
        <span className="site-footer__link-row">
          <a href={site.linkedInUrl} target="_blank" rel="noopener" className="text-link">
            LinkedIn
          </a>
        </span>
        <span className="site-footer__link-row">
          <ResumeLink className="text-link" />
        </span>
      </div>

      <div className="site-footer__meta">
        <p className="mono">{footer.credit}</p>
        <p className="mono">{site.location}</p>
      </div>
    </footer>
  )
}
