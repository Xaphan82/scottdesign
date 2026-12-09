import { screen } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import { renderPage } from '../test/renderPage'

describe('mobile menu', () => {
  test('the button opens and closes the menu and says which it will do', async () => {
    const { user } = renderPage('/')
    const button = screen.getByRole('button', { name: 'Open menu' })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(document.getElementById('mobile-menu')).toBeNull()

    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(button).toHaveAccessibleName('Close menu')
    // aria-controls points at the menu it opened.
    expect(document.getElementById(button.getAttribute('aria-controls')!)).toBeInTheDocument()

    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(button).toHaveAccessibleName('Open menu')
    expect(document.getElementById('mobile-menu')).toBeNull()
  })

  test('the menu lists Work, About, Resume and Get in touch', async () => {
    const { user } = renderPage('/')
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const links = [...document.getElementById('mobile-menu')!.querySelectorAll('a')]
    expect(links.map((link) => link.textContent?.trim())).toEqual(['Work', 'About', 'Resume', 'Get in touch'])
  })

  test('Esc closes it and puts focus back on the button', async () => {
    const { user } = renderPage('/')
    const button = screen.getByRole('button', { name: 'Open menu' })
    await user.click(button)
    await user.keyboard('{Escape}')
    expect(document.getElementById('mobile-menu')).toBeNull()
    expect(button).toHaveFocus()
  })

  test('tapping a link closes it', async () => {
    const { user } = renderPage('/work/playbuilder')
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const menu = document.getElementById('mobile-menu')!
    await user.click(menu.querySelector('a')!) // "Work"
    expect(document.getElementById('mobile-menu')).toBeNull()
  })

  test('tabbing out of it closes it', async () => {
    const { user } = renderPage('/')
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    // Button, then the four menu links, then out into the page.
    for (let i = 0; i < 5; i++) await user.tab()
    expect(document.getElementById('mobile-menu')).toBeNull()
  })
})
