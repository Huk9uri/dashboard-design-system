import { format } from 'date-fns'
import { type ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { DataTableColumnHeader } from '@/components/data-table'
import { LongText } from '@/components/long-text'
import { communicationOptions, insuranceOptions } from '../data/data'
import { type Appointment } from '../data/schema'
import { AppointmentStatus } from './appointment-status'
import { DataTableRowActions } from './data-table-row-actions'

export const appointmentsColumns: ColumnDef<Appointment>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && 'indeterminate')
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label='Select all'
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label='Select row'
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'startsAt',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Time' />
    ),
    cell: ({ row }) => (
      <span className='whitespace-nowrap'>
        {format(row.original.startsAt, 'HH:mm')}–
        {format(row.original.endsAt, 'HH:mm')}
      </span>
    ),
    enableHiding: false,
  },
  {
    accessorKey: 'patient',
    header: 'Patient',
    cell: ({ row }) => (
      <span className='font-medium'>{row.original.patient}</span>
    ),
    enableSorting: false,
  },
  {
    accessorKey: 'insurance',
    header: 'Insurance',
    cell: ({ row }) =>
      insuranceOptions.find((item) => item.value === row.original.insurance)
        ?.label ?? row.original.insurance,
    filterFn: (row, id, value) => value.includes(row.getValue(id)),
    enableSorting: false,
  },
  {
    accessorKey: 'test',
    header: 'Test',
    cell: ({ row }) => (
      <LongText className='max-w-64'>{row.original.test}</LongText>
    ),
    enableSorting: false,
  },
  {
    accessorKey: 'technician',
    header: 'Technician',
    enableSorting: false,
  },
  {
    accessorKey: 'location',
    header: 'Location',
    cell: ({ row }) => (
      <LongText className='max-w-64'>{row.original.location}</LongText>
    ),
    enableSorting: false,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => <AppointmentStatus status={row.original.status} />,
    filterFn: (row, id, value) => value.includes(row.getValue(id)),
    enableSorting: false,
  },
  {
    accessorKey: 'communication',
    header: () => <span className='sr-only'>Communication</span>,
    cell: ({ row }) => {
      const option = communicationOptions[row.original.communication]
      return (
        <Button
          variant='ghost'
          size='icon'
          aria-label={`${option.label} ${row.original.patient}`}
        >
          <option.icon aria-hidden='true' />
        </Button>
      )
    },
    enableSorting: false,
    enableHiding: false,
  },
  {
    id: 'actions',
    header: () => <span className='sr-only'>Actions</span>,
    cell: ({ row }) => <DataTableRowActions row={row} />,
    enableSorting: false,
    enableHiding: false,
  },
]
