import { useEffect, useMemo, useState } from 'react'
import { format } from 'date-fns'
import {
  type SortingState,
  type VisibilityState,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  useReactTable,
} from '@tanstack/react-table'
import { useTableUrlState, type NavigateFn } from '@/hooks/use-table-url-state'
import { Button } from '@/components/ui/button'
import {
  DataTable,
  DataTablePagination,
  DataTableToolbar,
} from '@/components/data-table'
import { appointmentStatuses, insuranceOptions } from '../data/data'
import { type Appointment } from '../data/schema'
import { AppointmentDateControls } from './appointment-date-controls'
import { appointmentsColumns } from './appointments-columns'

type AppointmentsTableProps = {
  data: Appointment[]
  search?: Record<string, unknown>
  navigate?: NavigateFn
  date?: string
  onDateChange?: (date: string) => void
}

const noopNavigate: NavigateFn = () => undefined

export function AppointmentsTable({
  data,
  search = {},
  navigate = noopNavigate,
  date = '2026-06-01',
  onDateChange = () => undefined,
}: AppointmentsTableProps) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [rowSelection, setRowSelection] = useState({})
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [hideVisited, setHideVisited] = useState(false)
  const visibleData = useMemo(
    () =>
      data.filter(
        (appointment) =>
          format(appointment.startsAt, 'yyyy-MM-dd') === date &&
          (!hideVisited || appointment.status !== 'visited')
      ),
    [data, date, hideVisited]
  )

  const {
    globalFilter,
    onGlobalFilterChange,
    columnFilters,
    onColumnFiltersChange,
    pagination,
    onPaginationChange,
    ensurePageInRange,
  } = useTableUrlState({
    search,
    navigate,
    pagination: { defaultPage: 1, defaultPageSize: 10 },
    globalFilter: { enabled: true, key: 'filter' },
    columnFilters: [
      { columnId: 'insurance', searchKey: 'insurance', type: 'array' },
      { columnId: 'status', searchKey: 'status', type: 'array' },
    ],
  })

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: visibleData,
    columns: appointmentsColumns,
    state: {
      sorting,
      rowSelection,
      columnVisibility,
      columnFilters,
      globalFilter,
      pagination,
    },
    enableRowSelection: true,
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    onColumnVisibilityChange: setColumnVisibility,
    onColumnFiltersChange,
    onGlobalFilterChange,
    onPaginationChange,
    globalFilterFn: (row, _columnId, value) => {
      const query = String(value).toLowerCase()
      return ['patient', 'test', 'technician', 'location'].some((key) =>
        String(row.getValue(key)).toLowerCase().includes(query)
      )
    },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  })

  useEffect(() => {
    ensurePageInRange(table.getPageCount())
  }, [ensurePageInRange, table])

  return (
    <div className='flex flex-1 flex-col gap-4'>
      <DataTableToolbar
        table={table}
        searchPlaceholder='Search appointments...'
        filters={[
          {
            columnId: 'insurance',
            title: 'Insurance',
            options: insuranceOptions,
          },
          { columnId: 'status', title: 'Status', options: appointmentStatuses },
        ]}
        leadingActions={
          <AppointmentDateControls date={date} onDateChange={onDateChange} />
        }
        trailingActions={
          <Button
            variant='outline'
            size='sm'
            aria-pressed={hideVisited}
            onClick={() => setHideVisited((value) => !value)}
          >
            Hide visited
          </Button>
        }
      />
      <div
        role='region'
        aria-label='Appointments table'
        tabIndex={0}
        className='overflow-hidden rounded-md border'
      >
        <DataTable table={table} className='min-w-6xl' />
      </div>
      <DataTablePagination table={table} className='mt-auto' />
    </div>
  )
}
