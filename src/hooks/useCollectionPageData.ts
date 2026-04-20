import { useQuery } from '@tanstack/react-query';
import { UI_STRINGS } from '@/constants/ui';

export function useCollectionPageData() {
  return useQuery({
    queryKey: ['collectionPageData'],
    queryFn: async () => {
      // Returning static UI labels and configurations for the collection page
      return UI_STRINGS.collectionPage;
    },
    staleTime: 1000 * 60 * 60, // 1 hour
    gcTime: 1000 * 60 * 60 * 2, // 2 hours
  });
}
