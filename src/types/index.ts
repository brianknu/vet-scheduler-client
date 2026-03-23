// ─── Shared ───────────────────────────────────────────────────────────────────

export type UUID = string

export type AppointmentStatus =
  | 'scheduled'
  | 'confirmed'
  | 'completed'
  | 'cancelled'
  | 'no_show'

// ─── Vet ──────────────────────────────────────────────────────────────────────

export interface Vet {
  id: UUID
  first_name: string
  last_name: string
  email: string
  phone?: string
  specialty?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

// ─── Client ───────────────────────────────────────────────────────────────────

export interface Client {
  id: UUID
  first_name: string
  last_name: string
  email: string
  phone?: string
  address?: string
  created_at: string
  updated_at: string
}

// ─── Pet ──────────────────────────────────────────────────────────────────────

export interface Pet {
  id: UUID
  client_id: UUID
  name: string
  species: string
  breed?: string
  date_of_birth?: string
  weight_kg?: number
  notes?: string
  created_at: string
  updated_at: string
}

// ─── Appointment ──────────────────────────────────────────────────────────────

export interface Appointment {
  id: UUID
  vet_id: UUID
  client_id: UUID
  pet_id: UUID
  starts_at: string
  ends_at: string
  reason: string
  status: AppointmentStatus
  notes?: string
  created_at: string
  updated_at: string
}

export interface CreateAppointmentRequest {
  vet_id: UUID
  client_id: UUID
  pet_id: UUID
  starts_at: string
  ends_at: string
  reason: string
  notes?: string
}

export interface AppointmentFilter {
  client_id?: UUID
  status?: AppointmentStatus
  date?: string // YYYY-MM-DD
}

// ─── API Error ────────────────────────────────────────────────────────────────

export interface ApiError {
  name: 'ApiError'
  status: number
  message: string
  isConflict: boolean
  isNotFound: boolean
}

export function makeApiError(status: number, message: string): ApiError {
  return {
    name: 'ApiError',
    status,
    message,
    isConflict: status === 409,
    isNotFound: status === 404,
  }
}

export function isApiError(err: unknown): err is ApiError {
  return typeof err === 'object' && err !== null && (err as ApiError).name === 'ApiError'
}
