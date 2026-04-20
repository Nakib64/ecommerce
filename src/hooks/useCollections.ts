import { useQuery } from '@tanstack/react-query';
import { getCollections, getCollectionBySlug, getCollectionFilters } from '@/lib/api';

export function useCollections() {
  return useQuery({
    queryKey: ['collections'],
    queryFn: getCollections,
    staleTime: 1000 * 60 * 30, // 30 minutes
  });
}

export function useCollectionDetails(slug: string, params: any = {}) {
  return useQuery({
    queryKey: ['collection', slug, params],
    queryFn: () => getCollectionBySlug(slug, params),
    enabled: !!slug,
    staleTime: 1000 * 60 * 30, // 30 minutes
    gcTime: 1000 * 60 * 60, // 1 hour
  });
}

export function useCollectionFilters(slug: string) {
  return useQuery({
    queryKey: ['collectionFilters', slug],
    queryFn: () => getCollectionFilters(slug),
    enabled: !!slug,
    staleTime: 1000 * 60 * 30, // 30 minutes
  });
}
