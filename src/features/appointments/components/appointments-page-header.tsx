import { Plus } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'

export function AppointmentsPageHeader() {
  return (
    <div className='flex flex-wrap items-end justify-between gap-2'>
      <div>
        <h2 className='text-2xl font-bold tracking-tight'>Appointments</h2>
        <p className='text-muted-foreground'>Manage scheduled appointments.</p>
      </div>
      <Button
        onClick={() =>
          toast.info(
            'New appointment form is not part of this reference feature.'
          )
        }
      >
        <Plus aria-hidden='true' />
        New Appointment
      </Button>
    </div>
  )
}
