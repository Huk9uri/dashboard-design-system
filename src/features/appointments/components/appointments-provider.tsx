import React, { useState } from 'react'
import useDialogState from '@/hooks/use-dialog-state'
import { type Appointment } from '../data/schema'

type AppointmentsDialogType = 'delete'

type AppointmentsContextType = {
  open: AppointmentsDialogType | null
  setOpen: (value: AppointmentsDialogType | null) => void
  currentAppointment: Appointment | null
  setCurrentAppointment: React.Dispatch<
    React.SetStateAction<Appointment | null>
  >
  returnFocusElement: HTMLElement | null
  setReturnFocusElement: React.Dispatch<
    React.SetStateAction<HTMLElement | null>
  >
}

const AppointmentsContext = React.createContext<AppointmentsContextType | null>(
  null
)

export function AppointmentsProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [open, setOpen] = useDialogState<AppointmentsDialogType>(null)
  const [currentAppointment, setCurrentAppointment] =
    useState<Appointment | null>(null)
  const [returnFocusElement, setReturnFocusElement] =
    useState<HTMLElement | null>(null)

  return (
    <AppointmentsContext
      value={{
        open,
        setOpen,
        currentAppointment,
        setCurrentAppointment,
        returnFocusElement,
        setReturnFocusElement,
      }}
    >
      {children}
    </AppointmentsContext>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAppointments() {
  const context = React.useContext(AppointmentsContext)
  if (!context) {
    throw new Error(
      'useAppointments has to be used within <AppointmentsProvider>'
    )
  }
  return context
}
