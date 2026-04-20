"use client";

import React from 'react';
import ProductCard from '@/components/ProductCard';
import ProductCardSkeleton from '@/components/ProductCardSkeleton';

interface CollectionGridProps {
  products: any[];
  isLoading: boolean;
  isInitialLoading: boolean;
  total: number;
  lastElementRef: (node: HTMLDivElement) => void;
  noMoreResultLabel: string;
  backToTopLabel: string;
}

export default function CollectionGrid({
  products,
  isLoading,
  isInitialLoading,
  total,
  lastElementRef,
  noMoreResultLabel,
  backToTopLabel,
}: CollectionGridProps) {
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-12 md:gap-x-8 md:gap-y-20 min-h-[600px]">
        {isInitialLoading ? (
          Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
        ) : (
          products.map((product, idx) => (
            <div 
              key={`${product.id}-${idx}`}
              ref={idx === products.length - 1 ? lastElementRef : null}
              className="animate-in fade-in duration-700"
            >
              <ProductCard {...product} />
            </div>
          ))
        )}
      </div>

      {isLoading && !isInitialLoading && (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 md:gap-x-8 mt-12">
           {Array.from({ length: 12 }).map((_, i) => <ProductCardSkeleton key={i} />)}
        </div>
      )}

      {!isLoading && !isInitialLoading && products.length > 0 && products.length >= total && (
        <div className="w-full text-center py-24 border-t border-gray-100 mt-20">
          <p className="text-[11px] font-black uppercase tracking-[0.4em] text-gray-300">{noMoreResultLabel}</p>
          <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="mt-6 text-[10px] font-bold uppercase border-b border-black hover:text-[#e21b22] hover:border-[#e21b22] transition-colors"
          >
              {backToTopLabel}
          </button>
        </div>
      )}
    </>
  );
}
