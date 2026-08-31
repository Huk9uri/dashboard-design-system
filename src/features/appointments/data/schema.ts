import { z } from 'zod'

export const appointmentStatusSchema = z.enum([
  'scheduled',
  'not-confirmed',
  'visited',
])

export const communicationTypeSchema = z.enum(['email', 'phone', 'sms'])

export const appointmentSchema = z.object({
  id: z.string(),
  startsAt: z.coerce.date(),
  endsAt: z.coerce.date(),
  patient: z.string(),
  insurance: z.string(),
  test: z.string(),
  technician: z.string(),
  location: z.string(),
  status: appointmentStatusSchema,
  communication: communicationTypeSchema,
})

export type Appointment = z.infer<typeof appointmentSchema>
export type AppointmentStatus = z.infer<typeof appointmentStatusSchema>
export type CommunicationType = z.infer<typeof communicationTypeSchema>
