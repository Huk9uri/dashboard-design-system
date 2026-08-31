import z from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import { Appointments } from '@/features/appointments'

const localDatePattern = /^\d{4}-\d{2}-\d{2}$/

const appointmentsSearchSchema = z.object({
  page: z.number().optional().catch(1),
  pageSize: z.number().optional().catch(10),
  filter: z.string().optional().catch(''),
  insurance: z.array(z.string()).optional().catch([]),
  status: z.array(z.string()).optional().catch([]),
  date: z.string().regex(localDatePattern).optional(),
})

export const Route = createFileRoute('/_authenticated/appointments/')({
  validateSearch: appointmentsSearchSchema,
  component: Appointments,
})
