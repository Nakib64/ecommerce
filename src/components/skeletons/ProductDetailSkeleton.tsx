import React from 'react';
import ShiningSkeleton from './ShiningSkeleton';

export default function ProductDetailSkeleton() {
  return (
    <div className="w-full flex justify-center pb-24 font-avenir text-[#333] bg-white">
      <div className="w-full max-w-[1600px] px-4 md:px-8 xl:px-12 mt-8 md:mt-12 overflow-x-hidden">
        {/* Breadcrumbs skeleton */}
        <ShiningSkeleton className="w-[30%] h-[14px] mb-8" />

        {/* Top 2-Column Product Grid */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 mb-20 lg:mb-24">
          <div className="w-full flex flex-col lg:flex-row gap-12 lg:gap-16">
            {/* Left Column: Image Gallery Skeleton */}
            <div className="lg:w-[60%] flex gap-4">
              <div className="w-[80px] hidden md:flex flex-col gap-4 shrink-0">
                <ShiningSkeleton className="w-full h-[100px] rounded-lg" />
                <ShiningSkeleton className="w-full h-[100px] rounded-lg" />
                <ShiningSkeleton className="w-full h-[100px] rounded-lg" />
              </div>
              <ShiningSkeleton className="w-full aspect-[4/5] rounded-2xl" />
            </div>

            {/* Right Column: Information & Checkout Skeleton */}
            <div className="lg:w-[40%] shrink-0 flex flex-col gap-6">
              <ShiningSkeleton className="w-[80%] h-[40px] rounded-md" />
              <ShiningSkeleton className="w-[40%] h-[30px] rounded-md" />
              <div className="border-t border-gray-100 my-4"></div>
              <ShiningSkeleton className="w-full h-[60px] rounded-full" />
              <ShiningSkeleton className="w-full h-[60px] rounded-full" />
              <ShiningSkeleton className="w-full h-[200px] rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
