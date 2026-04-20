"use client";

import React from 'react';
import Link from 'next/link';

// Sub-components
import ProductGallery from '@/components/pdp/ProductGallery';
import ProductInfo from '@/components/pdp/ProductInfo';
import ProductReviews from '@/components/pdp/ProductReviews';
import FrequentlyBought from '@/components/pdp/FrequentlyBought';
import TrustBadges from '@/components/pdp/TrustBadges';
import ProductBreadcrumbs from '@/components/pdp/ProductBreadcrumbs';
import ProductAuthenticityBlock from '@/components/pdp/ProductAuthenticityBlock';

// Reusing global components
import ProductSlider from '@/components/ProductSlider';
import { useProductDetails, useProductFilters } from '@/hooks/useProductDetails';
import ProductDetailSkeleton from '@/components/skeletons/ProductDetailSkeleton';

export default function ProductDetailsPage({ params }: { params: Promise<{ category: string, slug: string }> }) {
  const { category, slug } = React.use(params);

  const { data: product, isLoading: isProductLoading } = useProductDetails(category, slug);
  const { data: filters, isLoading: isFiltersLoading } = useProductFilters(category, slug);

  const loading = isProductLoading || isFiltersLoading;

  if (loading) return <ProductDetailSkeleton />;

  if (!product) return (
    <div className="w-full h-screen flex flex-col items-center justify-center gap-6 text-black bg-white">
      <h1 className="text-2xl font-black uppercase tracking-widest">Product Not Found</h1>
      <Link href="/collections/all" className="px-8 py-3 bg-black text-white text-[12px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all">
        Back to Shop
      </Link>
    </div>
  );

  return (
    <div className="w-full flex justify-center pb-24 font-avenir text-[#333] bg-white animate-in fade-in duration-1000">
      <div className="w-full px-4 md:px-8 xl:px-12 mt-8 md:mt-12 overflow-x-hidden">

        <ProductBreadcrumbs category={category} productName={product.name} />

        {/* Top 2-Column Product Grid */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 mb-20 lg:mb-24">
          <div className='w-full flex flex-col lg:flex-row gap-12 lg:gap-16'>
            {/* Left Column: Image Gallery */}
            <div className="lg:w-[60%]">
              <ProductGallery images={product.images} />
            </div>

            {/* Right Column: Information & Checkout */}
            <div className="lg:w-[40%] shrink-0">
              <ProductInfo product={product} specs={filters} />
            </div>
          </div>
        </div>

        <ProductAuthenticityBlock productId={product.id} />
        
        {/* Long Description Section */}
        <div className="w-full py-16 md:py-24 border-t border-gray-100 flex flex-col items-center">
          <div className="w-full max-w-4xl px-4">
            <h2 className="text-[14px] md:text-[16px] font-black uppercase tracking-[0.3em] text-center mb-10 text-gray-400">
              Product Overview
            </h2>
            <div className="text-[18px] md:text-[21px] leading-relaxed text-gray-700 font-normal italic text-center last:underline-offset-8">
              "{product.description}"
            </div>
          </div>
        </div>

        {/* Detailed Reviews Section */}
        <ProductReviews reviews={product.reviews || []} />

        {/* Frequently Bought Together */}
        <FrequentlyBought currentProduct={product} />

        {/* You May Also Like Slider */}
        <div className="w-full mb-16 mt-8 md:mb-24 flex flex-col items-center overflow-x-hidden">
          <div className="w-full">
            <ProductSlider title="YOU MAY ALSO LIKE" />
          </div>
        </div>

        {/* Trust & Security Info Blocks */}
        <TrustBadges />

      </div>
    </div>
  );
}
