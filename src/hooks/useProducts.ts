import { useQuery } from '@tanstack/react-query';
import { getProducts } from '@/lib/api';

export function useProducts(params: any = {}) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => getProducts(params),
    staleTime: 1000 * 60 * 30, // 30 minutes
    gcTime: 1000 * 60 * 60, // 1 hour
  });
}
