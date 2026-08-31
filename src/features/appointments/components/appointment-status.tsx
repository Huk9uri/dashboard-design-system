import { Badge } from '@/components/ui/badge'
import { appointmentStatuses } from '../data/data'
import { type AppointmentStatus as AppointmentStatusValue } from '../data/schema'

export function AppointmentStatus({
  status,
}: {
  status: AppointmentStatusValue
}) {
  const option = appointmentStatuses.find((item) => item.value === status)
  if (!option) return null

  return (
    <Badge variant='outline'>
      <option.icon aria-hidden='true' />
      {option.label}
    </Badge>
  )
}
