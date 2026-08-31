import { addDays, format, parseISO } from 'date-fns'
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'

type AppointmentDateControlsProps = {
  date: string
  onDateChange: (date: string) => void
}

const toLocalDate = (date: Date) => format(date, 'yyyy-MM-dd')

export function AppointmentDateControls({
  date,
  onDateChange,
}: AppointmentDateControlsProps) {
  const selected = parseISO(date)
  const label = format(selected, 'MMM d, yyyy')

  return (
    <div
      className='flex items-center gap-1'
      aria-label='Appointment date navigation'
    >
      <Button
        variant='ghost'
        size='sm'
        onClick={() => onDateChange(toLocalDate(new Date()))}
      >
        Today
      </Button>
      <Button
        variant='ghost'
        size='icon'
        aria-label='Previous date'
        onClick={() => onDateChange(toLocalDate(addDays(selected, -1)))}
      >
        <ChevronLeft aria-hidden='true' />
      </Button>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant='outline'
            size='sm'
            aria-label={`Selected date ${label}`}
          >
            <CalendarDays aria-hidden='true' />
            {label}
          </Button>
        </PopoverTrigger>
        <PopoverContent className='w-auto p-0'>
          <Calendar
            mode='single'
            selected={selected}
            onSelect={(value) => value && onDateChange(toLocalDate(value))}
          />
        </PopoverContent>
      </Popover>
      <Button
        variant='ghost'
        size='icon'
        aria-label='Next date'
        onClick={() => onDateChange(toLocalDate(addDays(selected, 1)))}
      >
        <ChevronRight aria-hidden='true' />
      </Button>
    </div>
  )
}
