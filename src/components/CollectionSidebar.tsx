"use client";

import React, { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';

interface SidebarProps {
  selectedBrands: string[];
  onBrandToggle: (brand: string) => void;
  priceRange: [number, number];
  onPriceChange: (range: [number, number]) => void;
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
  priceRange,
  onPriceChange 
}: SidebarProps) {
  return (
    <aside className="w-full lg:w-64 shrink-0 selection:bg-black selection:text-white">
      <div className="sticky top-[105px]">
        {/* Brand Section */}
        <FilterSection title="Brand">
          <div className="space-y-3">
            {[
              { name: 'Adidas', count: 187 },
              { name: 'Nike', count: 86 },
              { name: 'Jordan', count: 5 },
              { name: 'New Balance', count: 77 },
              { name: 'On Running', count: 54 },
              { name: 'Vans', count: 11 }
            ].map((brand) => (
              <label 
                key={brand.name} 
                className="flex items-center justify-between group cursor-pointer"
                onClick={() => onBrandToggle(brand.name)}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 border rounded-sm flex items-center justify-center transition-all ${
                    selectedBrands.includes(brand.name) ? 'bg-black border-black' : 'border-gray-300 group-hover:border-black'
                  }`}>
                    {selectedBrands.includes(brand.name) && <Check size={10} className="text-white" strokeWidth={4} />}
                  </div>
                  <span className={`text-[13px] transition-colors ${selectedBrands.includes(brand.name) ? 'text-black font-bold' : 'text-gray-600 group-hover:text-black'}`}>
                    {brand.name}
                  </span>
                </div>
                <span className="text-[11px] text-gray-400 font-medium">({brand.count})</span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Price Section */}
        <FilterSection title="Price">
          <div className="space-y-3 px-1">
            <div className="h-1 bg-gray-100 rounded-full relative overflow-hidden">
              <div className="absolute inset-y-0 left-0 right-1/2 bg-black rounded-full" />
            </div>
            <div className="flex justify-between text-[11px] font-bold text-gray-500 tracking-tighter">
              <span>₹0</span>
              <span>₹1,00,000+</span>
            </div>
          </div>
        </FilterSection>

        {/* Category Section */}
        <FilterSection title="Category" isOpenInitial={false}>
          <div className="space-y-2">
             {['Sneakers', 'Apparel', 'Accessories', 'Collectibles'].map(cat => (
               <div key={cat} className="text-[13px] text-gray-500 hover:text-black cursor-pointer transition-colors py-1">{cat}</div>
             ))}
          </div>
        </FilterSection>

        {/* Product Type */}
        <FilterSection title="Product Type" isOpenInitial={false}>
          <div className="space-y-2">
             {['Lifestyle', 'Running', 'Basketball', 'Training'].map(type => (
               <div key={type} className="text-[13px] text-gray-500 hover:text-black cursor-pointer transition-colors py-1">{type}</div>
             ))}
          </div>
        </FilterSection>

        {/* Size Section */}
        <FilterSection title="Size" isOpenInitial={false}>
          <div className="grid grid-cols-3 gap-2">
            {['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'].map(size => (
              <div key={size} className="border border-gray-200 py-2 text-center text-[11px] font-bold hover:border-black cursor-pointer transition-colors rounded-sm uppercase tracking-tighter">
                {size.split(' ')[1]}
              </div>
            ))}
          </div>
        </FilterSection>
      </div>
    </aside>
  );
}
