import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createAppointment, fetchAppointments } from '../api/appointments'
import type { AppointmentFilter, CreateAppointmentRequest } from '../types'

export function useAppointments(filter: AppointmentFilter = {}) {
  return useQuery({
    queryKey: ['appointments', filter],
    queryFn: () => fetchAppointments(filter),
  })
}

export function useCreateAppointment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: CreateAppointmentRequest) => createAppointment(body),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['appointments'] })
    },
  })
}
