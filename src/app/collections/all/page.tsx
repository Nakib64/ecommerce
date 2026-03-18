"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown, Filter, X } from 'lucide-react';
import CollectionSidebar from '@/components/CollectionSidebar';
import ProductCard from '@/components/ProductCard';
import ProductCardSkeleton from '@/components/ProductCardSkeleton';

// --- RELIABLE FREE ASSETS ---
const RELIABLE_IMAGES = [
  "/products/product1.png",
  "/products/product2.png",
  "/products/product3.png",
  "/products/product4.png"
];

const SORT_OPTIONS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: High to Low', value: 'price-high' },
  { label: 'Price: Low to High', value: 'price-low' },
  { label: 'Best Selling', value: 'best-selling' }
];

// --- MOCK DATA GENERATOR ---
const generateProducts = (start: number, count: number, filterBrands: string[] = [], sortBy: string = 'newest') => {
  const brands = ['Adidas', 'Nike', 'Jordan', 'New Balance', 'On Running', 'Vans'];
  const colors = ['Red', 'Blue', 'Black', 'White', 'Sand', 'Frost', 'Grey'];
  
  let totalPool: any[] = [];
  for (let i = 0; i < 100; i++) {
    const brand = brands[i % brands.length];
    if (filterBrands.length > 0 && !filterBrands.includes(brand)) continue;

    const color = colors[i % colors.length];
    const isSale = i % 3 === 0;
    const price = 8000 + (i % 15) * 1000;
    const originalPrice = isSale ? price + 4000 : undefined;

    totalPool.push({
      id: `prod-${i}`,
      brand,
      title: `${brand} Cloudmonster 2 ${color} ${i % 2 === 0 ? 'Black' : ''}`,
      priceValue: price, // For sorting
      price: `₹${price.toLocaleString()}`,
      originalPrice: originalPrice ? `₹${originalPrice.toLocaleString()}` : undefined,
      isSale,
      isInstantShip: i % 2 === 0,
      image: RELIABLE_IMAGES[i % RELIABLE_IMAGES.length]
    });
  }

  // Handle Sorting
  if (sortBy === 'price-high') {
    totalPool.sort((a, b) => b.priceValue - a.priceValue);
  } else if (sortBy === 'price-low') {
    totalPool.sort((a, b) => a.priceValue - b.priceValue);
  } else if (sortBy === 'newest') {
    totalPool.reverse();
  }

  return totalPool.slice(start, start + count);
};

export default function CollectionPage() {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
  const [sortBy, setSortBy] = useState('newest');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const observer = useRef<IntersectionObserver | null>(null);

  // Sync Products with Filters & Sort
  useEffect(() => {
    setIsInitialLoading(true);
    setLoading(true);
    
    const timer = setTimeout(() => {
        const initial = generateProducts(0, 12, selectedBrands, sortBy);
        setProducts(initial);
        setHasMore(initial.length === 12);
        setLoading(false);
        setIsInitialLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [selectedBrands, sortBy]);

  // Infinite Scroll Observer
  const lastElementRef = useCallback((node: HTMLDivElement) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        loadMore();
      }
    });

    if (node) observer.current.observe(node);
  }, [loading, hasMore]);

  const loadMore = () => {
    setLoading(true);
    setTimeout(() => {
      const moreProducts = generateProducts(products.length, 8, selectedBrands, sortBy);
      setProducts(prev => [...prev, ...moreProducts]);
      setLoading(false);
      if (moreProducts.length < 8 || products.length > 60) setHasMore(false);
    }, 800);
  };

  const handleBrandToggle = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  return (
    <div className="w-full bg-white font-avenir">
      
      {/* Banner Section */}
      <div className="w-full relative h-[250px] md:h-[550px] bg-[#f9f9f9] overflow-hidden group">
        <Image 
          src="/hero/hero_slide_1.webp" 
          alt="Big Payday Sale" 
          fill 
          className="object-cover object-center group-hover:scale-105 transition-transform duration-10000"
          priority
        />
        <div className="absolute inset-0 bg-black/5" />
      </div>

      <div className="max-w-[1600px] mx-auto px-4 md:px-8 xl:px-12 py-12">
        
        {/* Mobile Filter Drawer Overlay System */}
        <div className="fixed inset-0 z-200 lg:hidden pointer-events-none">
          <div 
            className={`absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity duration-500 ease-out pointer-events-auto ${
              isMobileFiltersOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            onClick={() => setIsMobileFiltersOpen(false)}
          />
          <div className={`absolute right-0 top-0 bottom-0 w-[85%] max-w-[400px] bg-white transform transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] flex flex-col shadow-2xl pointer-events-auto ${
            isMobileFiltersOpen ? 'translate-x-0' : 'translate-x-full'
          }`}>
            <div className="flex items-center justify-between p-8 border-b border-gray-100">
                <h2 className="text-[16px] font-black uppercase tracking-[0.2em]">Refine By</h2>
                <button 
                    onClick={() => setIsMobileFiltersOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                    <X size={24} strokeWidth={1.5} />
                </button>
            </div>
            <div className="flex-1 overflow-y-auto p-8">
              <CollectionSidebar 
                  selectedBrands={selectedBrands}
                  onBrandToggle={handleBrandToggle}
                  priceRange={priceRange}
                  onPriceChange={setPriceRange}
              />
            </div>
            <div className="p-8 bg-white border-t border-gray-100">
                <button 
                    onClick={() => setIsMobileFiltersOpen(false)}
                    className="w-full bg-black text-white py-4 text-[12px] font-bold uppercase tracking-widest shadow-xl active:scale-[0.98] transition-transform"
                >
                    Show {products.length} Products
                </button>
            </div>
          </div>
        </div>

        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-[10px] md:text-[11px] text-gray-400 uppercase tracking-widest mb-10">
          <Link href="/" className="hover:text-black transition-colors">Home</Link>
          <span className="text-gray-300">/</span>
          <span className="text-black font-bold">Collection</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar */}
          <div className="hidden lg:block">
            <CollectionSidebar 
                selectedBrands={selectedBrands}
                onBrandToggle={handleBrandToggle}
                priceRange={priceRange}
                onPriceChange={setPriceRange}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            
            {/* Toolbar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
              <div className="flex flex-wrap items-center gap-2">
                <button 
                  onClick={() => setIsMobileFiltersOpen(true)}
                  className="flex lg:hidden items-center gap-2 border border-gray-200 px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-all shadow-sm"
                >
                  <Filter size={14} /> Filters
                </button>
                
                {selectedBrands.map(brand => (
                    <div key={brand} className="flex items-center gap-2 bg-black text-white px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-tighter shadow-sm">
                        {brand}
                        <X size={12} className="cursor-pointer hover:text-gray-300" onClick={() => handleBrandToggle(brand)} />
                    </div>
                ))}
                
                {selectedBrands.length > 0 && (
                    <button 
                        onClick={() => setSelectedBrands([])}
                        className="text-[10px] font-bold uppercase border-b border-black ml-2 hover:text-[#e21b22] hover:border-[#e21b22] transition-colors"
                    >
                        Clear All
                    </button>
                )}
              </div>

              <div className="flex items-center justify-between md:justify-end gap-8 border-t md:border-t-0 border-gray-100 pt-6 md:pt-0">
                <p className="text-[12px] text-gray-400 font-bold uppercase tracking-tighter">
                  <span className="text-black">{products.length}</span> Products Found
                </p>
                
                <div className="flex items-center gap-3 cursor-pointer relative">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#aaa]">Sort:</span>
                    <button 
                        onClick={() => setIsSortOpen(!isSortOpen)}
                        className="text-[11px] font-bold uppercase tracking-widest text-black flex items-center gap-1.5 focus:outline-none"
                    >
                        {SORT_OPTIONS.find(o => o.value === sortBy)?.label} <ChevronDown size={14} className={`transition-transform duration-300 ${isSortOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {isSortOpen && (
                        <>
                            <div className="fixed inset-0 z-20" onClick={() => setIsSortOpen(false)} />
                            <div className="absolute top-full right-0 w-56 bg-white border border-gray-100 shadow-2xl mt-4 rounded-sm p-2 z-30 divide-y divide-gray-50 animate-in fade-in slide-in-from-top-2 duration-200">
                                {SORT_OPTIONS.map(option => (
                                    <div 
                                        key={option.value} 
                                        onClick={() => {
                                            setSortBy(option.value);
                                            setIsSortOpen(false);
                                        }}
                                        className={`px-4 py-3 text-[11px] font-bold uppercase tracking-tighter hover:bg-gray-50 transition-colors ${sortBy === option.value ? 'text-[#e21b22]' : 'text-black'}`}
                                    >
                                        {option.label}
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
              </div>
            </div>

            {/* Product Grid */}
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

            {loading && !isInitialLoading && (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 md:gap-x-8 mt-12">
                 {Array.from({ length: 10 }).map((_, i) => <ProductCardSkeleton key={i} />)}
              </div>
            )}

            {!hasMore && !isInitialLoading && products.length > 0 && (
              <div className="w-full text-center py-24 border-t border-gray-100 mt-20">
                <p className="text-[11px] font-black uppercase tracking-[0.4em] text-gray-300">No more style in this collection</p>
                <button 
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="mt-6 text-[10px] font-bold uppercase border-b border-black hover:text-[#e21b22] hover:border-[#e21b22] transition-colors"
                >
                    Back To Top
                </button>
              </div>
            )}
            
            {products.length === 0 && !isInitialLoading && (
               <div className="w-full py-40 text-center">
                  <p className="text-[14px] font-bold text-gray-400 uppercase tracking-widest">No products match your current filters.</p>
                  <button onClick={() => { setSelectedBrands([]); setSortBy('newest'); }} className="mt-4 text-[12px] font-black uppercase border-b-2 border-black">Reset Filters</button>
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
