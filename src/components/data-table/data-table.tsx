import { type Table as TanStackTable, flexRender } from '@tanstack/react-table'
import { cn } from '@/lib/utils'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { getAriaSort } from './sort-aria'

type DataTableProps<TData> = {
  table: TanStackTable<TData>
  emptyMessage?: React.ReactNode
  className?: string
  headerRowClassName?: string
  rowClassName?: string
  headClassName?: string
  cellClassName?: string
}

export function DataTable<TData>({
  table,
  emptyMessage = 'No results.',
  className,
  headerRowClassName,
  rowClassName,
  headClassName,
  cellClassName,
}: DataTableProps<TData>) {
  const rows = table.getRowModel().rows

  return (
    <Table className={className}>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id} className={headerRowClassName}>
            {headerGroup.headers.map((header) => (
              <TableHead
                key={header.id}
                colSpan={header.colSpan}
                aria-sort={getAriaSort(header.column)}
                className={cn(
                  headClassName,
                  header.column.columnDef.meta?.className,
                  header.column.columnDef.meta?.thClassName
                )}
              >
                {header.isPlaceholder
                  ? null
                  : flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {rows.length ? (
          rows.map((row) => (
            <TableRow
              key={row.id}
              data-state={row.getIsSelected() && 'selected'}
              aria-selected={row.getIsSelected()}
              className={rowClassName}
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell
                  key={cell.id}
                  className={cn(
                    cellClassName,
                    cell.column.columnDef.meta?.className,
                    cell.column.columnDef.meta?.tdClassName
                  )}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell
              colSpan={table.getVisibleLeafColumns().length}
              className='h-24 text-center'
            >
              {emptyMessage}
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}
