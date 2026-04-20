import { useQuery } from '@tanstack/react-query';
import { getNavLinks } from '@/lib/api';

export function useNavLinks() {
  return useQuery({
    queryKey: ['navigation'],
    queryFn: async () => {
      const data = await getNavLinks();
      return data;
    },
    staleTime: 1000 * 60 * 60, // 1 hour
    gcTime: 1000 * 60 * 60 * 2, // 2 hours
  });
}
