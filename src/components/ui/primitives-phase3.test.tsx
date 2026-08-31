import '@/styles/index.css'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'
import { Badge } from './badge'
import { Button } from './button'
import { Checkbox } from './checkbox'

describe('Phase 3 primitive states', () => {
  afterEach(() => {
    document.documentElement.style.removeProperty('--destructive-foreground')
  })

  it('renders link buttons with semantic default and hover colors', async () => {
    const screen = await render(
      <Button asChild variant='link'>
        <a href='#link-target'>Documentation</a>
      </Button>
    )
    const link = screen.getByRole('link', { name: 'Documentation' })

    expect(getComputedStyle(link.element()).color).toBe('rgb(55, 75, 190)')

    await userEvent.hover(link)

    await vi.waitFor(() =>
      expect(getComputedStyle(link.element()).color).toBe('rgb(121, 131, 189)')
    )
  })

  it('renders destructive Button and Badge foregrounds from the semantic token', async () => {
    document.documentElement.style.setProperty(
      '--destructive-foreground',
      'rgb(1 2 3)'
    )
    const screen = await render(
      <>
        <Button variant='destructive'>Delete</Button>
        <Badge variant='destructive'>Deleted</Badge>
      </>
    )

    expect(
      getComputedStyle(screen.getByRole('button', { name: 'Delete' }).element())
        .color
    ).toBe('rgb(1, 2, 3)')
    expect(getComputedStyle(screen.getByText('Deleted').element()).color).toBe(
      'rgb(1, 2, 3)'
    )
  })

  it('renders a minus instead of a check for an indeterminate checkbox', async () => {
    const screen = await render(
      <Checkbox checked='indeterminate' aria-label='Select all rows' />
    )
    const checkbox = screen.getByRole('checkbox', { name: 'Select all rows' })
    const checkIcon = checkbox.element().querySelector('[data-checked-icon]')
    const indeterminateIcon = checkbox
      .element()
      .querySelector('[data-indeterminate-icon]')

    expect(checkbox.element()).toHaveAttribute('data-state', 'indeterminate')
    expect(checkIcon).not.toBeNull()
    expect(indeterminateIcon).not.toBeNull()
    expect(getComputedStyle(checkIcon!).display).toBe('none')
    expect(getComputedStyle(indeterminateIcon!).display).not.toBe('none')
  })
})
