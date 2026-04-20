"use client";

import React, { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';

import { CollectionFilters } from '@/types';

interface SidebarProps {
  selectedBrands: string[];
  onBrandToggle: (brand: string) => void;
  selectedCategories: string[];
  onCategoryToggle: (category: string) => void;
  selectedTypes?: string[];
  onTypeToggle?: (type: string) => void;
  selectedSizes: string[];
  onSizeToggle: (size: string) => void;
  priceRange: [number, number];
  onPriceChange: (range: [number, number]) => void;
  filters?: CollectionFilters;
}

interface FilterSectionProps {
  title: string;
  isOpenInitial?: boolean;
  children: React.ReactNode;
}

const FilterSection = ({ title, isOpenInitial = true, children }: FilterSectionProps) => {
  const [isOpen, setIsOpen] = useState(isOpenInitial);

  return (
    <div className="border-b border-gray-100 py-4 last:border-0 font-avenir">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between group focus:outline-none"
      >
        <span className="text-[14px] font-bold uppercase tracking-widest text-[#1a1a1a]">{title}</span>
        <ChevronDown 
          size={16} 
          className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>
      <div className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'max-h-[500px] mt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
        {children}
      </div>
    </div>
  );
};

export default function CollectionSidebar({ 
  selectedBrands, 
  onBrandToggle,
  selectedCategories,
  onCategoryToggle,
  selectedTypes = [],
  onTypeToggle,
  selectedSizes,
  onSizeToggle,
  priceRange,
  onPriceChange,
  filters
}: SidebarProps) {
  if (!filters) return null;

  return (
    <aside className="w-full lg:w-64 shrink-0 selection:bg-black selection:text-white">
      <div className="sticky top-[105px]">
        {/* Brand Section */}
        {filters.brands && filters.brands.length > 0 && (
          <FilterSection title="Brands">
            <div className="space-y-3">
              {filters.brands.map((brand) => (
                <label 
                  key={brand.id} 
                  className="flex items-center justify-between group cursor-pointer"
                  onClick={() => onBrandToggle(brand.slug)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 border rounded-sm flex items-center justify-center transition-all ${
                      selectedBrands.includes(brand.slug) ? 'bg-black border-black' : 'border-gray-300 group-hover:border-black'
                    }`}>
                      {selectedBrands.includes(brand.slug) && <Check size={10} className="text-white" strokeWidth={4} />}
                    </div>
                    <span className={`text-[13px] transition-colors ${selectedBrands.includes(brand.slug) ? 'text-black font-bold' : 'text-gray-600 group-hover:text-black'}`}>
                      {brand.name}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </FilterSection>
        )}

        {/* Price Section */}
        {filters.priceRange && (
          <FilterSection title="Price">
            <div className="space-y-3 px-1">
              <div className="h-1 bg-gray-100 rounded-full relative overflow-hidden">
                <div className="absolute inset-y-0 left-0 right-1/2 bg-black rounded-full" />
              </div>
              <div className="flex justify-between text-[11px] font-bold text-gray-500 tracking-tighter">
                <span>₹{filters.priceRange.min.toLocaleString()}</span>
                <span>₹{filters.priceRange.max.toLocaleString()}</span>
              </div>
            </div>
          </FilterSection>
        )}

        {/* Category Section */}
        {filters.categories && filters.categories.length > 0 && (
          <FilterSection title="Category" isOpenInitial={false}>
            <div className="space-y-2">
               {filters.categories.map((cat) => (
                 <label 
                   key={cat.id} 
                   className="flex items-center gap-2 text-[13px] text-gray-500 hover:text-black cursor-pointer transition-colors py-1 font-avenir"
                   onClick={() => onCategoryToggle(cat.slug)}
                 >
                   <div className={`w-3 h-3 border rounded-xs transition-all ${selectedCategories.includes(cat.slug) ? 'bg-black border-black shadow-[0_0_0_1px_black]' : 'border-gray-300'}`}>
                     {selectedCategories.includes(cat.slug) && <Check size={8} className="text-white mx-auto" strokeWidth={4} />}
                   </div>
                   <span className={selectedCategories.includes(cat.slug) ? 'text-black font-bold' : ''}>{cat.name}</span>
                 </label>
               ))}
            </div>
          </FilterSection>
        )}

        {/* Product Type Section */}
        {filters.productTypes && filters.productTypes.length > 0 && onTypeToggle && (
          <FilterSection title="Product Type" isOpenInitial={false}>
            <div className="space-y-2">
               {filters.productTypes.map((type) => (
                 <label 
                   key={type.id} 
                   className="flex items-center gap-2 text-[13px] text-gray-500 hover:text-black cursor-pointer transition-colors py-1 font-avenir"
                   onClick={() => onTypeToggle(type.slug)}
                 >
                   <div className={`w-3 h-3 border rounded-xs transition-all ${selectedTypes.includes(type.slug) ? 'bg-black border-black shadow-[0_0_0_1px_black]' : 'border-gray-300'}`}>
                     {selectedTypes.includes(type.slug) && <Check size={8} className="text-white mx-auto" strokeWidth={4} />}
                   </div>
                   <span className={selectedTypes.includes(type.slug) ? 'text-black font-bold' : ''}>{type.name}</span>
                 </label>
               ))}
            </div>
          </FilterSection>
        )}

        {/* Size Section */}
        {filters.sizes && filters.sizes.length > 0 && (
          <FilterSection title="Size" isOpenInitial={false}>
            <div className="grid grid-cols-3 gap-2">
              {filters.sizes.map((size) => (
                <div 
                  key={size.id} 
                  onClick={() => onSizeToggle(size.value)}
                  className={`border py-2 text-center text-[11px] font-bold cursor-pointer transition-all rounded-sm uppercase tracking-tighter ${
                    selectedSizes.includes(size.value) ? 'border-black bg-black text-white shadow-xl scale-[1.02]' : 'border-gray-200 hover:border-black text-gray-600'
                  }`}
                >
                  {size.value}
                </div>
              ))}
            </div>
          </FilterSection>
        )}
      </div>
    </aside>
  );
}
