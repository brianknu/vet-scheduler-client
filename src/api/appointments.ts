import { api } from './client'
import type { Appointment, AppointmentFilter, CreateAppointmentRequest } from '../types'

export function fetchAppointments(filter: AppointmentFilter = {}): Promise<Appointment[]> {
  const params = new URLSearchParams()
  if (filter.client_id) params.set('client_id', filter.client_id)
  if (filter.status) params.set('status', filter.status)
  if (filter.date) params.set('date', filter.date)
  const qs = params.toString()
  return api.get<Appointment[]>(`/appointments${qs ? `?${qs}` : ''}`)
}

export function createAppointment(body: CreateAppointmentRequest): Promise<Appointment> {
  return api.post<Appointment>('/appointments', body)
}
