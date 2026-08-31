import {
  CalendarCheck,
  CircleAlert,
  History,
  Mail,
  MessageSquare,
  Phone,
} from 'lucide-react'
import { type AppointmentStatus, type CommunicationType } from './schema'

export const appointmentStatuses: {
  label: string
  value: AppointmentStatus
  icon: React.ComponentType<{ className?: string }>
}[] = [
  { label: 'Scheduled', value: 'scheduled', icon: CalendarCheck },
  { label: 'Not confirmed', value: 'not-confirmed', icon: CircleAlert },
  { label: 'Visited', value: 'visited', icon: History },
]

export const insuranceOptions = [
  { label: 'Life', value: 'life' },
  { label: 'Health', value: 'health' },
  { label: 'Long-Term Disability', value: 'long-term-disability' },
  { label: 'Auto Insurance', value: 'auto-insurance' },
]

export const communicationOptions: Record<
  CommunicationType,
  { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  email: { label: 'Email', icon: Mail },
  phone: { label: 'Phone', icon: Phone },
  sms: { label: 'SMS', icon: MessageSquare },
}
