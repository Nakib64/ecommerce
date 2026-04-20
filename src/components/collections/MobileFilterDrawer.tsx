"use client";

import { X } from 'lucide-react';
import CollectionSidebar from '@/components/CollectionSidebar';
import { CollectionFilters } from '@/types';

interface MobileFilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  refineByLabel: string;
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
  showProductsLabel: string;
  productsCount: number;
}

export default function MobileFilterDrawer({
  isOpen,
  onClose,
  refineByLabel,
  selectedBrands,
  onBrandToggle,
  selectedCategories,
  onCategoryToggle,
  selectedTypes,
  onTypeToggle,
  selectedSizes,
  onSizeToggle,
  priceRange,
  onPriceChange,
  filters,
  showProductsLabel,
  productsCount,
}: MobileFilterDrawerProps) {
  return (
    <div className="fixed inset-0 z-200 lg:hidden pointer-events-none">
      <div 
        className={`absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity duration-500 ease-out pointer-events-auto ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />
      <div className={`absolute right-0 top-0 bottom-0 w-[85%] max-w-[400px] bg-white transform transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] flex flex-col shadow-2xl pointer-events-auto ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex items-center justify-between p-8 border-b border-gray-100">
            <h2 className="text-[16px] font-black uppercase tracking-[0.2em]">{refineByLabel}</h2>
            <button 
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
                <X size={24} strokeWidth={1.5} />
            </button>
        </div>
        <div className="flex-1 overflow-y-auto p-8">
          <CollectionSidebar 
              selectedBrands={selectedBrands}
              onBrandToggle={onBrandToggle}
              selectedCategories={selectedCategories}
              onCategoryToggle={onCategoryToggle}
              selectedTypes={selectedTypes}
              onTypeToggle={onTypeToggle}
              selectedSizes={selectedSizes}
              onSizeToggle={onSizeToggle}
              priceRange={priceRange}
              onPriceChange={onPriceChange}
              filters={filters}
          />
        </div>
        <div className="p-8 bg-white border-t border-gray-100">
            <button 
                onClick={onClose}
                className="w-full bg-black text-white py-4 text-[12px] font-bold uppercase tracking-widest shadow-xl active:scale-[0.98] transition-transform"
            >
                {showProductsLabel.replace('{count}', productsCount.toString())}
            </button>
        </div>
      </div>
    </div>
  );
}
