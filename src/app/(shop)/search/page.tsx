"use client";

import React, { useRef, useCallback, useEffect, Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import ProductCardSkeleton from '@/components/ProductCardSkeleton';
import { useProducts } from '@/hooks/useProducts';
import { Product } from '@/types';
import { Search } from 'lucide-react';
import Loading from '@/components/Loading';
import RefinementSearch from '@/components/search/RefinementSearch';
import SortMenu from '@/components/search/SortMenu';
import FilterSidebar from '@/components/search/FilterSidebar';

function SearchResults() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get('q') || '';
  
  const [products, setProducts] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('newest');
  const observer = useRef<IntersectionObserver | null>(null);

  const { data: searchRes, isLoading, isInitialLoading } = useProducts({
    search: urlQuery,
    page: currentPage,
    limit: 12,
    sort: sortBy
  });

  const mapProductForCard = useCallback((p: Product) => ({
    id: p.id,
    slug: p.slug,
    title: p.name,
    price: `₹${parseFloat(p.price.toString()).toLocaleString()}`,
    originalPrice: p.original_price ? `₹${parseFloat(p.original_price.toString()).toLocaleString()}` : undefined,
    isSale: p.is_sale,
    isInstantShip: p.tags?.includes('HOT'),
    image: p.images?.[0] || "",
    categoryName: p.collections?.[0]?.collection?.slug || "sneakers"
  }), []);

  useEffect(() => {
    if (searchRes) {
      const mapped = searchRes.items.map(mapProductForCard);
      // Ensure we only replace items if we are actively changing queries or sorting
      if (currentPage === 1) {
        setProducts(mapped);
      } else {
        setProducts(prev => [...prev, ...mapped]);
      }
    }
  }, [searchRes, currentPage, mapProductForCard]);

  // Reset pagination if the query or sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [urlQuery, sortBy]);

  const lastElementRef = useCallback((node: HTMLDivElement) => {
    if (isLoading) return;
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && products.length < (searchRes?.total || 0)) {
        setCurrentPage(prev => prev + 1);
      }
    });

    if (node) observer.current.observe(node);
  }, [isLoading, products.length, searchRes?.total]);

  const total = searchRes?.total || 0;

  return (
    <div className="max-w-[1600px] mx-auto px-4 md:px-8 xl:px-[4vw] py-12 font-avenir min-h-[70vh]">
      {/* Top Search Bar */}
      <div className="mb-16 max-w-5xl mx-auto">
        <RefinementSearch />
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
        {/* Sidebar */}
        <FilterSidebar />
        
        {/* Main Content */}
        <div className="flex-1">
          <div className="flex items-center justify-end mb-8">
            <SortMenu sortBy={sortBy} setSortBy={setSortBy} />
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-12 md:gap-x-8 md:gap-y-16">
            {isInitialLoading ? (
              Array.from({ length: 12 }).map((_, i) => <ProductCardSkeleton key={i} />)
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
              {Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)}
            </div>
          )}

          {!isLoading && !isInitialLoading && products.length === 0 && (
            <div className="py-40 text-center space-y-6">
              <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-gray-300">
                <Search size={32} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-black uppercase tracking-widest">No matching products</h2>
                <p className="text-gray-400 text-sm mt-2">Try adjusting your search or filters to find what you're looking for.</p>
              </div>
            </div>
          )}

          {!isLoading && !isInitialLoading && products.length > 0 && products.length >= total && (
            <div className="w-full text-center py-24 border-t border-gray-100 mt-20">
              <p className="text-[11px] font-black uppercase tracking-[0.4em] text-gray-300">End of results</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<Loading minHeight="80vh" hasText />}>
      <SearchResults />
    </Suspense>
  );
}
