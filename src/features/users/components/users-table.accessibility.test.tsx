import { expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'
import { type NavigateFn } from '@/hooks/use-table-url-state'
import { type User } from '../data/schema'
import { UsersDialogs } from './users-dialogs'
import { UsersProvider } from './users-provider'
import { UsersTable } from './users-table'

const user: User = {
  id: 'user-1',
  firstName: 'Alice',
  lastName: 'Admin',
  username: 'alice',
  email: 'alice@example.com',
  phoneNumber: '+1 555 0100',
  status: 'active',
  role: 'admin',
  createdAt: new Date('2026-01-01'),
  updatedAt: new Date('2026-01-01'),
}

async function renderUsersTable() {
  const navigate: NavigateFn = () => undefined
  return render(
    <UsersProvider>
      <UsersTable data={[user]} search={{}} navigate={navigate} />
      <UsersDialogs />
    </UsersProvider>
  )
}

it('exposes row selection through aria-selected', async () => {
  const screen = await renderUsersTable()
  const row = screen.getByText('alice', { exact: true }).element().closest('tr')

  expect(row).not.toBeNull()
  expect(row).toHaveAttribute('aria-selected', 'false')

  await userEvent.click(screen.getByRole('checkbox', { name: 'Select row' }))

  await vi.waitFor(() => expect(row).toHaveAttribute('aria-selected', 'true'))
})

it('names the row action trigger and returns focus after closing delete confirmation', async () => {
  const screen = await renderUsersTable()
  const trigger = screen.getByRole('button', { name: 'Open actions for alice' })

  await userEvent.click(trigger)
  const deleteItem = screen.getByRole('menuitem', { name: /Delete/i })
  expect(deleteItem.element()).toHaveAttribute('data-variant', 'destructive')
  await userEvent.click(deleteItem)

  await expect.element(screen.getByRole('alertdialog')).toBeVisible()
  await userEvent.keyboard('{Escape}')
  await vi.waitFor(() => expect(trigger.element()).toHaveFocus())
})

it('exposes TanStack sorting state through aria-sort', async () => {
  const screen = await renderUsersTable()
  const sortButton = screen.getByRole('button', { name: /Username/i })
  const header = sortButton.element().closest('th')

  expect(header).not.toBeNull()
  expect(header).toHaveAttribute('aria-sort', 'none')

  await userEvent.click(sortButton)
  await userEvent.click(screen.getByRole('menuitem', { name: /^Asc$/i }))

  await vi.waitFor(() =>
    expect(header).toHaveAttribute('aria-sort', 'ascending')
  )
})
