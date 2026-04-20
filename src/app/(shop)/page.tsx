"use client";

import React, { useMemo } from 'react';
import Hero from '@/components/Hero';
import SpotlightSlider from '@/components/SpotlightSlider';
import CategorySlider from '@/components/CategorySlider';
import ProductSlider from '@/components/ProductSlider';
import PromoBanner from '@/components/PromoBanner';
import FAQSection from '@/components/FAQSection';
import BrandSlider from '@/components/BrandSlider'; // If fallback needed
import { useHomeLayout } from '@/hooks/useHomeLayout';
import { useQuery } from '@tanstack/react-query';
import { getFaqs } from '@/lib/api';

// Skeletons
import {
  HeroSkeleton,
  ProductSliderSkeleton,
  SpotlightSkeleton,
  CategorySliderSkeleton,
  PromoBannerSkeleton
} from '@/components/skeletons/HomeSkeletons';

export default function Home() {
  const { data: layout, isLoading: isLayoutLoading } = useHomeLayout();

  const { data: faqs, isLoading: isFaqsLoading } = useQuery({
    queryKey: ['faqs'],
    queryFn: getFaqs,
    staleTime: 1000 * 60 * 60,
  });

  // Re-map spotlight products safely
  const mappedSpotlight = useMemo(() => {
    if (!layout?.spotlight?.products) return [];
    return layout.spotlight.products.map((p: any) => ({
      id: p.id,
      slug: p.slug || p.id.toString(),
      categoryName: p.categoryName || 'sneakers',
      title: p.name || p.title,
      price: typeof p.price === 'string' ? p.price : `₹${parseFloat(p.price).toLocaleString()}`,
      originalPrice: p.original_price ? `₹${parseFloat(p.original_price).toLocaleString()}` : undefined,
      image: p.image || p.images?.[0],
      tags: p.tags || [],
      subcategory: p.subcategory || []
    }));
  }, [layout?.spotlight?.products]);

  // General product mapper used for showcases
  const mapProducts = (products: any[]) => {
    if (!products) return [];
    return products.map((p: any) => ({
      id: p.id,
      slug: p.slug || p.id.toString(),
      title: p.name || p.title,
      price: typeof p.price === 'string' ? p.price : `₹${parseFloat(p.price).toLocaleString()}`,
      originalPrice: p.original_price ? `₹${parseFloat(p.original_price).toLocaleString()}` : undefined,
      isSale: p.is_sale || p.isSale,
      image: p.image || p.images?.[0],
      categoryName: p.categoryName || 'sneakers',
      subcategory: p.subcategory || []
    }));
  };

  if (isLayoutLoading) {
    return (
      <div className="flex flex-col w-full overflow-hidden pb-[80px]">
        <HeroSkeleton />
        <ProductSliderSkeleton />
        <SpotlightSkeleton />
        <ProductSliderSkeleton />
        <CategorySliderSkeleton />
        <PromoBannerSkeleton />
      </div>
    );
  }

  if (!layout) return null;

  const { hero, promos, showcases, spotlight, topCategories } = layout;

  return (
    <div className="flex flex-col w-full overflow-hidden pb-[80px] animate-in fade-in duration-700">

      {/* Dynamic Hero Section */}
      {hero && hero.length > 0 && hero.some((h: any) => h.isVisible) ? (
        <div className="w-full">
          <Hero banners={hero} />
        </div>
      ) : null}

      {/* Dynamic Showcases (e.g. New Arrivals) - First Layout Block */}
      {showcases?.[0]?.isVisible && (
        <ProductSlider
          title={showcases[0].title}
          viewAllLabel={`View All ${showcases[0].title}`}
          viewAllLink={`/collections/${showcases[0].category}`}
          products={mapProducts(showcases[0].products)}
        />
      )}

      {/* Dynamic Spotlight */}
      {spotlight?.isVisible && mappedSpotlight.length > 0 && (
        <SpotlightSlider
          title={spotlight.title}
          subtitle="CURATED DROPS • REFRESHED DAILY"
          items={mappedSpotlight}
        />
      )}

      {/* Dynamic Showcases - Second Layout Block */}
      {showcases?.[1]?.isVisible && (
        <ProductSlider
          title={showcases[1].title}
          viewAllLabel={`View All ${showcases[1].title}`}
          viewAllLink={`/collections/${showcases[1].category}`}
          products={mapProducts(showcases[1].products)}
        />
      )}

      {/* Dynamic Top Categories */}
      {topCategories?.isVisible && topCategories.categories.length > 0 && (
        <CategorySlider
          title={topCategories.title}
          categories={topCategories.categories.map(c => ({ ...c, image_url: c.image }))}
        />
      )}

      {/* 1st Promo Banner */}
      {promos?.banner1?.isVisible && (
        <PromoBanner
          image={promos.banner1.image}
          link={`/collections/${promos.banner1.category}`}
        />
      )}

      <div className="pt-20"></div>

      {/* 2nd Promo "Slider" or BrandSlider depending on data */}
      {promos?.banner_slider?.isVisible ? (
        <BrandSlider items={promos.banner_slider.items} />
      ) : null}

      <div className="pt-10"></div>

      {/* 3rd Promo Banner */}
      {promos?.banner2?.isVisible && (
        <PromoBanner
          image={promos.banner2.image}
          link={`/collections/${promos.banner2.category}`}
        />
      )}

      <div className="pt-10"></div>

      {/* Dynamic Showcases - Third Layout Block */}
      {showcases?.[2]?.isVisible && (
        <ProductSlider
          title={showcases[2].title}
          viewAllLabel={`View All ${showcases[2].title}`}
          viewAllLink={`/collections/${showcases[2].category}`}
          products={mapProducts(showcases[2].products)}
        />
      )}

      {/* Static FAQs as footer */}
      {!isFaqsLoading && faqs && faqs.length > 0 && (
        <FAQSection
          title="FAQ"
          faqs={faqs}
        />
      )}
    </div>
  );
}
