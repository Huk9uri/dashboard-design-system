import { toast } from 'sonner'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { useAppointments } from './appointments-provider'

export function AppointmentsDialogs() {
  const {
    open,
    setOpen,
    currentAppointment,
    setCurrentAppointment,
    returnFocusElement,
  } = useAppointments()

  if (!currentAppointment) return null

  const closeDelete = () => {
    setOpen('delete')
    setCurrentAppointment(null)
  }

  return (
    <ConfirmDialog
      open={open === 'delete'}
      onOpenChange={closeDelete}
      destructive
      returnFocusElement={returnFocusElement}
      title={`Delete appointment for ${currentAppointment.patient}?`}
      desc='This reference action does not call a backend.'
      confirmText='Delete'
      handleConfirm={() => {
        toast.info(`Delete requested for ${currentAppointment.patient}.`)
        closeDelete()
      }}
    />
  )
}
