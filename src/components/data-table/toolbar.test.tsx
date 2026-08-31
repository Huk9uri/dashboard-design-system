import {
  type ColumnDef,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { expect, it } from 'vitest'
import { render } from 'vitest-browser-react'
import { DataTableToolbar } from './toolbar'

type Item = { name: string }

const columns: ColumnDef<Item>[] = [{ accessorKey: 'name' }]

function TestToolbar() {
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <DataTableToolbar
      table={table}
      leadingActions={<button type='button'>Date filter</button>}
      trailingActions={<button type='button'>Create</button>}
    />
  )
}

it('renders feature controls in the toolbar extension points', async () => {
  const screen = await render(<TestToolbar />)

  await expect
    .element(screen.getByRole('button', { name: 'Date filter' }))
    .toBeVisible()
  await expect
    .element(screen.getByRole('button', { name: 'Create' }))
    .toBeVisible()
})
