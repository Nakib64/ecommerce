"use client";

import React from 'react';


import Link from 'next/link';

// Sub-components
import ProductGallery from '@/components/pdp/ProductGallery';
import ProductInfo from '@/components/pdp/ProductInfo';
import FrequentlyBought from '@/components/pdp/FrequentlyBought';
import TrustBadges from '@/components/pdp/TrustBadges';

// Reusing global components
import ProductSlider from '@/components/ProductSlider';

export default function ProductDetailsPage() {
  return (
    <div className="w-full flex justify-center pb-24 font-avenir text-[#333]">
      <div className="w-full  px-4 md:px-8 xl:px-12 mt-8 md:mt-12 overflow-x-hidden">

        {/* Breadcrumb */}
        <div className="text-[10px] md:text-[11px] tracking-wide text-gray-500 mb-8 md:mb-12 uppercase flex gap-2">
          <Link href="/" className="hover:text-black transition-colors">Home</Link>
          <span>/</span>
          <Link href="#" className="hover:text-black transition-colors">Products</Link>
          <span>/</span>
          <span className="text-gray-400">Adidas Hyperboost Edge 'Red White'</span>
        </div>

        {/* Top 2-Column Product Grid */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 mb-20 lg:mb-24">

          <div className='w-full flex flex-col lg:flex-row gap-12 lg:gap-16'>
            {/* Left Column: Image Gallery */}
            <div >
              <ProductGallery />
            </div>

            {/* Right Column: Information & Checkout */}
            <div className="shrink-0">
              <ProductInfo />
            </div>
          </div>


        </div>

        {/* Bottom Full-Width Modules */}

        {/* SKU Block */}
        <div className="w-full bg-[#f8f9fa] p-6 md:p-8 flex flex-col gap-2 rounded-sm mb-16 md:mb-24">
          <p className="text-[12px] text-gray-500">SKU: K1913</p>
          <p className="text-[12px] text-gray-500">Shop Now on <Link href="#" className="text-black underline">www.hypefly.co.in</Link></p>
        </div>

        {/* Frequently Bought Together */}
        <FrequentlyBought />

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
