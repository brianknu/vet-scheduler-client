import { useQuery } from '@tanstack/react-query'
import { fetchVets } from '../api/vets'

export function useVets() {
  return useQuery({
    queryKey: ['vets'],
    queryFn: fetchVets,
  })
}
