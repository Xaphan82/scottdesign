import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { site } from '../content/site'
import { CopyEmailButton } from './CopyEmailButton'

// A stand-in for the clipboard, so tests can make copying succeed or fail.
const writeText = vi.fn<(text: string) => Promise<void>>()

beforeEach(() => {
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
  // Fake timers let the test skip ahead 2 seconds instead of waiting.
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
  writeText.mockReset()
})

/** Clicks the button and lets the copy finish. */
async function clickCopy() {
  await act(async () => {
    fireEvent.click(screen.getByRole('button'))
  })
}

/** The hidden text screen readers announce. */
function announcement() {
  return document.querySelector('[aria-live="polite"]')?.textContent
}

describe('copy email button', () => {
  test('copies the address, shows it worked, then resets after 2 seconds', async () => {
    writeText.mockResolvedValue()
    render(<CopyEmailButton />)
    expect(screen.getByRole('button')).toHaveAccessibleName('Copy email address')

    await clickCopy()
    expect(writeText).toHaveBeenCalledWith(site.email)
    expect(screen.getByRole('button')).toHaveAccessibleName('Email address copied')
    expect(announcement()).toBe('Email address copied')

    act(() => vi.advanceTimersByTime(1999))
    expect(screen.getByRole('button')).toHaveAccessibleName('Email address copied')
    act(() => vi.advanceTimersByTime(1))
    expect(screen.getByRole('button')).toHaveAccessibleName('Copy email address')
    expect(announcement()).toBe('')
  })

  test('says so when copying fails', async () => {
    writeText.mockRejectedValue(new Error('not allowed'))
    render(<CopyEmailButton />)

    await clickCopy()
    expect(screen.getByRole('button')).toHaveAccessibleName('Copy failed, select the address instead')
    expect(announcement()).toBe('Copy failed, select the address instead')
  })
})
