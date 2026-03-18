"use client";

export default function ProductCardSkeleton() {
  return (
    <div className="w-full flex flex-col font-avenir animate-pulse">
      {/* Image Skeleton */}
      <div className="relative aspect-4/3 bg-gray-100 rounded-lg overflow-hidden mb-[18px]">
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
      </div>
      
      {/* Title Skeleton */}
      <div className="flex flex-col items-center mb-3">
        <div className="h-3 bg-gray-100 rounded-full w-[85%] mb-1.5" />
        <div className="h-3 bg-gray-100 rounded-full w-[40%]" />
      </div>
      
      {/* Price Skeleton */}
      <div className="flex items-center justify-center gap-2">
        <div className="h-4 bg-gray-100 rounded-full w-[60px]" />
        <div className="h-3 bg-gray-100 rounded-full w-[45px]" />
      </div>

      <style jsx>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
}
