import { useEffect, useRef, useState } from 'react'
import { site } from '../content/site'
import './CopyEmailButton.css'

type CopyStatus = 'idle' | 'copied' | 'failed'

const LABELS: Record<CopyStatus, string> = {
  idle: 'Copy email address',
  copied: 'Email address copied',
  failed: 'Copy failed, select the address instead',
}

/** How long the check mark (or failure message) stays before resetting. */
const RESET_AFTER_MS = 2000

/**
 * Round button next to the email link. Copies the address to the clipboard,
 * shows a check for 2 seconds and tells screen reader users what happened.
 */
export function CopyEmailButton() {
  const [status, setStatus] = useState<CopyStatus>('idle')
  // A ref keeps the timer id between renders without causing a re-render.
  const timer = useRef<number | undefined>(undefined)

  // Clear a pending timer if the button disappears (e.g. on page change).
  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copy() {
    try {
      // navigator.clipboard is missing on non-HTTPS pages, so this throws there too.
      await navigator.clipboard.writeText(site.email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setStatus('idle'), RESET_AFTER_MS)
  }

  const label = LABELS[status]

  return (
    <>
      <button type="button" className="copy-email" onClick={copy} aria-label={label} title={label}>
        {status === 'copied' ? (
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12l5 5L20 7" />
          </svg>
        ) : (
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="9" width="12" height="12" rx="2" />
            <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
          </svg>
        )}
      </button>
      {/* Screen readers announce whatever text appears in here. */}
      <span className="visually-hidden" aria-live="polite">
        {status === 'idle' ? '' : label}
      </span>
    </>
  )
}
