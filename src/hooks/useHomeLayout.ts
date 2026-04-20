import { useQuery } from '@tanstack/react-query';
import { 
  getBanners,
  getCollections,
  getCollectionBySlug,
  getLandingPage
} from '@/lib/api';

export function useHomeLayout() {
  return useQuery({
    queryKey: ['homeLayout'],
    queryFn: async () => {
      // Fetch dynamic landing page config and standard data in parallel
      const [landingConfig, heroBanners, allCollections, newArrivals, featured] = await Promise.all([
        getLandingPage().catch(() => null),
        getBanners('HERO').catch(() => []),
        getCollections().catch(() => []),
        getCollectionBySlug('new-arrivals').catch(() => null),
        getCollectionBySlug('featured').catch(() => null)
      ]);

      // Determine spotlight collection based on config
      const spotlightSlug = landingConfig?.spotlight_config?.collection_slug || 'trending';
      const spotlightCollection = await getCollectionBySlug(spotlightSlug).catch(() => null);

      return {
        // Use manual hero slides if configured, else fallback to standard banners
        hero: (landingConfig?.hero_slides && landingConfig.hero_slides.length > 0)
          ? landingConfig.hero_slides.map((s: any) => ({ ...s, isVisible: true, image_url: s.image, category_link: s.link }))
          : heroBanners.map(b => ({ ...b, isVisible: true })),
        
        showcases: [
          {
            title: landingConfig?.new_arrivals_title || 'New Arrivals',
            category: 'new-arrivals',
            products: newArrivals?.products?.map(p => p.product) || [],
            isVisible: !!newArrivals
          },
          {
            title: landingConfig?.featured_title || 'Featured Collection',
            category: 'featured',
            products: featured?.products?.map(p => p.product) || [],
            isVisible: !!featured
          }
        ],

        spotlight: {
          title: landingConfig?.spotlight_config?.title || 'Trending Now',
          subtitle: landingConfig?.spotlight_config?.subtitle || 'CURATED DROPS • REFRESHED DAILY',
          products: spotlightCollection?.products?.map(p => p.product) || [],
          isVisible: !!spotlightCollection
        },

        topCategories: {
          title: landingConfig?.category_sections?.title || 'Top Categories',
          categories: allCollections.slice(0, 4).map(c => ({
            name: c.name,
            slug: c.slug,
            image: c.image_url
          })),
          isVisible: allCollections.length > 0
        },

        promos: {
          banner1: { 
            isVisible: !!landingConfig?.promo_sections?.banner1?.title,
            image: landingConfig?.promo_sections?.banner1?.image || "/promo_banner_1.png",
            category: landingConfig?.promo_sections?.banner1?.link || "all"
          },
          banner2: { 
            isVisible: !!landingConfig?.promo_sections?.banner2?.title,
            image: landingConfig?.promo_sections?.banner2?.image || "/promo_banner_2.png",
            category: landingConfig?.promo_sections?.banner2?.link || "all"
          },
          banner_slider: { isVisible: false, items: [] as any[] }
        }
      };
    },
    staleTime: 1000 * 60 * 15,
  });
}
