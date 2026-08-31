import { useRef } from 'react'
import { DotsHorizontalIcon } from '@radix-ui/react-icons'
import { type Row } from '@tanstack/react-table'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { type Appointment } from '../data/schema'
import { useAppointments } from './appointments-provider'

export function DataTableRowActions({ row }: { row: Row<Appointment> }) {
  const triggerRef = useRef<HTMLButtonElement>(null)
  const { setOpen, setCurrentAppointment, setReturnFocusElement } =
    useAppointments()
  const appointment = row.original

  const showPlaceholder = (action: string) =>
    toast.info(`${action} is not part of this reference feature.`)

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          ref={triggerRef}
          variant='ghost'
          size='icon'
          aria-label={`Open actions for ${appointment.patient}`}
        >
          <DotsHorizontalIcon aria-hidden='true' />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        <DropdownMenuItem onClick={() => showPlaceholder('Edit')}>
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => showPlaceholder('Reschedule')}>
          Reschedule
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => showPlaceholder('Archive')}>
          Archive
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant='destructive'
          onClick={() => {
            setReturnFocusElement(triggerRef.current)
            setCurrentAppointment(appointment)
            setOpen('delete')
          }}
        >
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
