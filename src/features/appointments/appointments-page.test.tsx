import { expect, it } from 'vitest'
import { render } from 'vitest-browser-react'
import { AppointmentsPageHeader } from './components/appointments-page-header'
import { AppointmentsProvider } from './components/appointments-provider'

it('renders the appointments heading and primary action', async () => {
  const screen = await render(
    <AppointmentsProvider>
      <AppointmentsPageHeader />
    </AppointmentsProvider>
  )

  await expect
    .element(screen.getByRole('heading', { name: 'Appointments' }))
    .toBeVisible()
  await expect
    .element(screen.getByRole('button', { name: 'New Appointment' }))
    .toBeVisible()
})
