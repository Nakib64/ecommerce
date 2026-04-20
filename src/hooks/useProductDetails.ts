import { useQuery } from '@tanstack/react-query';
import { getProductBySlug, getProductReviews } from '@/lib/api';

export function useProductDetails(category: string, slug: string) {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: async () => {
      const product = await getProductBySlug(slug);
      // Fetch reviews in parallel if they aren't included in the main product call
      const reviews = await getProductReviews(slug).catch(() => []);
      return { ...product, reviews };
    },
    enabled: !!slug,
    staleTime: 1000 * 60 * 30, // 30 minutes
    gcTime: 1000 * 60 * 60, // 1 hour
  });
}

export function useProductFilters(category: string, slug: string) {
  // Since real API doesn't have a specific "filters" endpoint per product,
  // we might use static filters or derive them from product categories/tags.
  // For now, we'll keep it as a placeholder that returns some defaults.
  return useQuery({
    queryKey: ['filters', category, slug],
    queryFn: async () => {
      return {
        colors: [],
        sizes: [],
        brands: []
      };
    },
    enabled: !!slug,
    staleTime: 1000 * 60 * 30,
  });
}
