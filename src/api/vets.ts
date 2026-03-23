import { api } from './client'
import type { Vet } from '../types'

export function fetchVets(): Promise<Vet[]> {
  return api.get<Vet[]>('/vets')
}
