import { screen } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import { projects } from '../content/projects'
import { renderPage } from '../test/renderPage'

/** A project's Quick look button, e.g. "Quick look: Playbuilder". (The +/− sign is hidden from screen readers.) */
function quickLookButton(projectName: string) {
  return screen.getByRole('button', { name: `Quick look: ${projectName}` })
}

describe('Quick look', () => {
  test('every panel starts closed', () => {
    renderPage('/')
    for (const project of projects) {
      const button = quickLookButton(project.name)
      expect(button).toHaveAttribute('aria-expanded', 'false')
      expect(button).toHaveTextContent('+')
      const panel = document.getElementById(button.getAttribute('aria-controls')!)
      expect(panel, `${project.name}: aria-controls must point at its panel`).toBeInTheDocument()
      expect(panel).not.toBeVisible()
    }
  })

  test('only one panel is open at a time', async () => {
    const { user } = renderPage('/')
    const [first, second] = projects

    const firstButton = quickLookButton(first.name)
    const firstPanel = document.getElementById(firstButton.getAttribute('aria-controls')!)!
    await user.click(firstButton)
    expect(firstButton).toHaveAttribute('aria-expanded', 'true')
    expect(firstButton).toHaveTextContent('−')
    expect(firstPanel).toBeVisible()

    // Opening the second closes the first.
    await user.click(quickLookButton(second.name))
    expect(quickLookButton(second.name)).toHaveAttribute('aria-expanded', 'true')
    expect(firstButton).toHaveAttribute('aria-expanded', 'false')
    expect(firstPanel).not.toBeVisible()

    // Clicking it again closes it.
    await user.click(quickLookButton(second.name))
    expect(quickLookButton(second.name)).toHaveAttribute('aria-expanded', 'false')
  })
})
