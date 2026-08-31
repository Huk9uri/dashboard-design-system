import { expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'
import { appointments } from '../data/appointments'
import { AppointmentsDialogs } from './appointments-dialogs'
import { AppointmentsProvider } from './appointments-provider'
import { AppointmentsTable } from './appointments-table'

async function renderTable() {
  return render(
    <AppointmentsProvider>
      <AppointmentsTable data={appointments} />
      <AppointmentsDialogs />
    </AppointmentsProvider>
  )
}

it('renders the verified appointment columns', async () => {
  const screen = await renderTable()

  for (const label of [
    'Time',
    'Patient',
    'Insurance',
    'Test',
    'Technician',
    'Location',
    'Status',
  ]) {
    const heading = screen.getByText(label, { exact: true })
    const cells = await heading.all()
    expect(cells.some((cell) => cell.element().closest('th'))).toBe(true)
  }
})

it('exposes verified row actions and returns focus after delete confirmation', async () => {
  const screen = await renderTable()
  const trigger = screen.getByRole('button', {
    name: 'Open actions for Dianne Russell',
  })

  await userEvent.click(trigger)
  for (const action of ['Edit', 'Reschedule', 'Archive']) {
    await expect
      .element(screen.getByRole('menuitem', { name: action }))
      .toBeVisible()
  }
  const deleteItem = screen.getByRole('menuitem', { name: 'Delete' })
  expect(deleteItem.element()).toHaveAttribute('data-variant', 'destructive')

  await userEvent.click(deleteItem)
  await expect.element(screen.getByRole('alertdialog')).toBeVisible()
  await userEvent.keyboard('{Escape}')
  await vi.waitFor(() => expect(trigger.element()).toHaveFocus())
})

it('keeps the overflowing table and essential controls keyboard accessible', async () => {
  const screen = await renderTable()
  const region = screen.getByRole('region', { name: 'Appointments table' })

  expect(region.element()).toHaveAttribute('tabindex', '0')
  expect(
    region.element().querySelector('[data-slot="table-container"]')
  ).toHaveClass('overflow-x-auto')

  for (const name of [
    'Today',
    'Previous date',
    'Selected date Jun 1, 2026',
    'Next date',
    'Insurance',
    'Status',
    'Hide visited',
    'View',
  ]) {
    await expect.element(screen.getByRole('button', { name })).toBeVisible()
  }
})

it('provides text filters and the verified hide visited control', async () => {
  const screen = await renderTable()
  const search = screen.getByPlaceholder('Search appointments...')

  await userEvent.fill(search, 'Bessie')
  await expect.element(screen.getByText('Bessie Cooper')).toBeVisible()
  await expect
    .element(screen.getByText('Dianne Russell'))
    .not.toBeInTheDocument()

  await userEvent.clear(search)
  await userEvent.click(screen.getByRole('button', { name: 'Hide visited' }))
  await expect
    .element(screen.getByText('Marvin McKinney'))
    .not.toBeInTheDocument()
})

it('keeps the selected local date available when table filters reset', async () => {
  const screen = await renderTable()

  await expect
    .element(screen.getByRole('button', { name: 'Selected date Jun 1, 2026' }))
    .toBeVisible()
  await userEvent.fill(
    screen.getByPlaceholder('Search appointments...'),
    'Bessie'
  )
  await userEvent.click(screen.getByRole('button', { name: /Reset/i }))

  await expect
    .element(screen.getByRole('button', { name: 'Selected date Jun 1, 2026' }))
    .toBeVisible()
  await expect.element(screen.getByText('Dianne Russell')).toBeVisible()
})

it('exposes selection and Time sorting semantics', async () => {
  const screen = await renderTable()
  const row = screen.getByText('Dianne Russell').element().closest('tr')
  const sortButton = screen.getByRole('button', { name: /Time/i })
  const header = sortButton.element().closest('th')

  expect(row).toHaveAttribute('aria-selected', 'false')
  expect(header).toHaveAttribute('aria-sort', 'none')

  await userEvent.click(
    screen.getByRole('checkbox', { name: 'Select row' }).nth(0)
  )
  await vi.waitFor(() => expect(row).toHaveAttribute('aria-selected', 'true'))

  await userEvent.click(sortButton)
  await userEvent.click(screen.getByRole('menuitem', { name: 'Asc' }))
  await vi.waitFor(() =>
    expect(header).toHaveAttribute('aria-sort', 'ascending')
  )
})
