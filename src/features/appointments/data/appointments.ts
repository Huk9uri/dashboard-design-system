import { appointmentSchema, type Appointment } from './schema'

const rows = [
  {
    id: 'appointment-1',
    startsAt: '2026-06-01T14:15:00',
    endsAt: '2026-06-01T15:00:00',
    patient: 'Dianne Russell',
    insurance: 'health',
    test: 'Upper Abdomen General',
    technician: 'Kristin',
    location: 'Manchester, Kentucky',
    status: 'scheduled',
    communication: 'email',
  },
  {
    id: 'appointment-2',
    startsAt: '2026-06-01T17:45:00',
    endsAt: '2026-06-01T18:00:00',
    patient: 'Bessie Cooper',
    insurance: 'long-term-disability',
    test: 'Gynecologic Disorders',
    technician: 'Kristin',
    location: 'San Jose, South Dakota',
    status: 'not-confirmed',
    communication: 'phone',
  },
  {
    id: 'appointment-3',
    startsAt: '2026-06-01T17:00:00',
    endsAt: '2026-06-01T17:30:00',
    patient: 'Marvin McKinney',
    insurance: 'life',
    test: 'Brain, Spinal Cord, and Nerve Disorders',
    technician: 'Colleen',
    location: 'Santa Ana, Illinois',
    status: 'visited',
    communication: 'sms',
  },
  {
    id: 'appointment-4',
    startsAt: '2026-06-01T15:45:00',
    endsAt: '2026-06-01T16:30:00',
    patient: 'Esther Howard',
    insurance: 'auto-insurance',
    test: 'Digestive Disorders',
    technician: 'Colleen',
    location: 'New Jersey',
    status: 'scheduled',
    communication: 'phone',
  },
] as const

export const appointments: Appointment[] = rows.map((row) =>
  appointmentSchema.parse(row)
)
