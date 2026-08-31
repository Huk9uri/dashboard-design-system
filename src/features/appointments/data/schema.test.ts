import { describe, expect, it } from 'vitest'
import { appointmentSchema } from './schema'

const appointmentInput = {
  id: 'appointment-1',
  startsAt: '2026-06-01T09:00:00',
  endsAt: '2026-06-01T09:30:00',
  patient: 'Dianne Russell',
  insurance: 'Health',
  test: 'Upper Abdomen General',
  technician: 'Kristin',
  location: 'Manchester, Kentucky',
  status: 'scheduled',
  communication: 'email',
}

describe('appointmentSchema', () => {
  it('coerces serializable datetime input to repository Date values', () => {
    const appointment = appointmentSchema.parse(appointmentInput)

    expect(appointment.startsAt).toBeInstanceOf(Date)
    expect(appointment.endsAt).toBeInstanceOf(Date)
  })

  it('keeps visited as a verified appointment status', () => {
    expect(
      appointmentSchema.parse({ ...appointmentInput, status: 'visited' }).status
    ).toBe('visited')
  })

  it('rejects rows missing a displayed field', () => {
    const { patient: _patient, ...invalidInput } = appointmentInput

    expect(() => appointmentSchema.parse(invalidInput)).toThrow()
  })
})
