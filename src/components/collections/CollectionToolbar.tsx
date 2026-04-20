"use client";

import { ChevronDown, Filter, X } from 'lucide-react';

interface CollectionToolbarProps {
  productsCount: number;
  productsFoundLabel: string;
  filtersLabel: string;
  onMobileFiltersOpen: () => void;
  selectedBrands: string[];
  onBrandToggle: (brand: string) => void;
  clearAllLabel: string;
  onClearAll: () => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  sortLabel: string;
  sortOptions: { label: string; value: string }[];
  isSortOpen: boolean;
  setIsSortOpen: (open: boolean) => void;
}

export default function CollectionToolbar({
  productsCount,
  productsFoundLabel,
  filtersLabel,
  onMobileFiltersOpen,
  selectedBrands,
  onBrandToggle,
  clearAllLabel,
  onClearAll,
  sortBy,
  setSortBy,
  sortLabel,
  sortOptions,
  isSortOpen,
  setIsSortOpen,
}: CollectionToolbarProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <button 
          onClick={onMobileFiltersOpen}
          className="flex lg:hidden items-center gap-2 border border-gray-200 px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-all shadow-sm"
        >
          <Filter size={14} /> {filtersLabel}
        </button>
        
        {selectedBrands.map(brand => (
            <div key={brand} className="flex items-center gap-2 bg-black text-white px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-tighter shadow-sm">
                {brand}
                <X size={12} className="cursor-pointer hover:text-gray-300" onClick={() => onBrandToggle(brand)} />
            </div>
        ))}
        
        {selectedBrands.length > 0 && (
            <button 
                onClick={onClearAll}
                className="text-[10px] font-bold uppercase border-b border-black ml-2 hover:text-[#e21b22] hover:border-[#e21b22] transition-colors"
            >
                {clearAllLabel}
            </button>
        )}
      </div>

      <div className="flex items-center justify-between md:justify-end gap-8 border-t md:border-t-0 border-gray-100 pt-6 md:pt-0">
        <p className="text-[12px] text-gray-400 font-bold uppercase tracking-tighter">
          {productsFoundLabel.replace('{count}', productsCount.toString())}
        </p>
        
        <div className="flex items-center gap-3 cursor-pointer relative">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#aaa]">{sortLabel}</span>
            <button 
                onClick={() => setIsSortOpen(!isSortOpen)}
                className="text-[11px] font-bold uppercase tracking-widest text-black flex items-center gap-1.5 focus:outline-none"
            >
                {sortOptions.find((o) => o.value === sortBy)?.label} <ChevronDown size={14} className={`transition-transform duration-300 ${isSortOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isSortOpen && (
                <>
                    <div className="fixed inset-0 z-20" onClick={() => setIsSortOpen(false)} />
                    <div className="absolute top-full right-0 w-56 bg-white border border-gray-100 shadow-2xl mt-4 rounded-sm p-2 z-30 divide-y divide-gray-50 animate-in fade-in slide-in-from-top-2 duration-200">
                        {sortOptions.map((option) => (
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
  );
}
