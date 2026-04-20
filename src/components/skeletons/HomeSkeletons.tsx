import React from 'react';
import ShiningSkeleton from './ShiningSkeleton';

export function HeroSkeleton() {
  return (
    <div className="w-full h-[60vh] md:h-[80vh] flex">
      <ShiningSkeleton className="w-full h-full rounded-none" />
    </div>
  );
}

export function ProductSliderSkeleton() {
  return (
    <div className="w-full max-w-[1600px] mx-auto px-4 md:px-8 xl:px-[4vw] py-16">
      <div className="flex justify-between items-center mb-10">
        <ShiningSkeleton className="h-[30px] w-[200px]" />
        <ShiningSkeleton className="h-[20px] w-[100px]" />
      </div>
      <div className="flex gap-6 overflow-hidden">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="min-w-[280px] w-[280px] flex-shrink-0 flex flex-col gap-4">
            <ShiningSkeleton className="w-full aspect-[4/5] rounded-xl" />
            <ShiningSkeleton className="h-[20px] w-full" />
            <ShiningSkeleton className="h-[15px] w-[60%]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CategorySliderSkeleton() {
  return (
    <div className="w-full bg-[#f8f8f8] py-20 px-4 md:px-8 lg:px-12">
      <ShiningSkeleton className="h-[30px] w-[250px] mb-12 mx-auto" />
      <div className="flex gap-4 overflow-hidden mt-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <ShiningSkeleton key={i} className="min-w-[140px] h-[40px] rounded-full" />
        ))}
      </div>
    </div>
  );
}

export function SpotlightSkeleton() {
  return (
    <div className="w-full bg-black py-20 px-4 md:px-8 lg:px-12">
      <div className="max-w-[1600px] mx-auto flex flex-col items-center">
        <ShiningSkeleton className="h-[40px] w-[300px] rounded-lg mb-16" style={{ background: '#222' }} />
        <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 overflow-hidden">
          {Array.from({ length: 4 }).map((_, i) => (
             <ShiningSkeleton key={i} className="w-full aspect-[3/4] rounded-sm" style={{ background: '#222' }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function PromoBannerSkeleton() {
  return (
    <div className="w-full px-4 md:px-8 xl:px-[4vw] py-10">
      <ShiningSkeleton className="w-full h-[300px] md:h-[500px] rounded-2xl" />
    </div>
  );
}
