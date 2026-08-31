import {
  type ColumnDef,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { expect, it } from 'vitest'
import { render } from 'vitest-browser-react'
import { DataTable } from './data-table'

type Item = { name: string }

const columns: ColumnDef<Item>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
  },
]

function TestTable({ data }: { data: Item[] }) {
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return <DataTable table={table} />
}

it('renders rows and cells from an existing TanStack table instance', async () => {
  const screen = await render(<TestTable data={[{ name: 'Appointment' }]} />)

  const header = screen
    .getByText('Name', { exact: true })
    .element()
    .closest('th')

  expect(header).not.toBeNull()
  expect(header).toHaveAttribute('aria-sort', 'none')
  await expect
    .element(screen.getByRole('cell', { name: 'Appointment' }))
    .toBeVisible()
})

it('renders the shared empty state with the visible column span', async () => {
  const screen = await render(<TestTable data={[]} />)
  const emptyCell = screen.getByRole('cell', { name: 'No results.' })

  await expect.element(emptyCell).toBeVisible()
  expect(emptyCell.element()).toHaveAttribute('colspan', '1')
})
