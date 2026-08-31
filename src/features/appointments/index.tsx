import { getRouteApi } from '@tanstack/react-router'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { AppointmentsDialogs } from './components/appointments-dialogs'
import { AppointmentsPageHeader } from './components/appointments-page-header'
import { AppointmentsProvider } from './components/appointments-provider'
import { AppointmentsTable } from './components/appointments-table'
import { appointments } from './data/appointments'

const route = getRouteApi('/_authenticated/appointments/')

export function Appointments() {
  const search = route.useSearch()
  const navigate = route.useNavigate()
  const date = search.date ?? '2026-06-01'

  return (
    <AppointmentsProvider>
      <Header fixed>
        <Search className='me-auto' />
        <ThemeSwitch />
        <ConfigDrawer />
        <ProfileDropdown />
      </Header>
      <Main className='flex flex-1 flex-col gap-4 sm:gap-6'>
        <AppointmentsPageHeader />
        <AppointmentsTable
          data={appointments}
          search={search}
          navigate={navigate}
          date={date}
          onDateChange={(nextDate) =>
            navigate({
              search: (previous) => ({
                ...previous,
                page: undefined,
                date: nextDate,
              }),
            })
          }
        />
      </Main>
      <AppointmentsDialogs />
    </AppointmentsProvider>
  )
}
