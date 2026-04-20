"use client";

import React, { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';

interface FilterSectionProps {
  title: string;
  isOpenInitial?: boolean;
  children: React.ReactNode;
}

const FilterSection = ({ title, isOpenInitial = false, children }: FilterSectionProps) => {
  const [isOpen, setIsOpen] = useState(isOpenInitial);

  return (
    <div className="border-b border-gray-100 py-5 last:border-0 font-avenir">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between group focus:outline-none"
      >
        <span className="text-[14px] font-bold text-[#1a1a1a] tracking-wide">{title}</span>
        <ChevronDown 
          size={16} 
          className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pt-5">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function FilterSidebar() {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  
  // Price states
  const MAX_PRICE = 4406499;
  const [priceRange, setPriceRange] = useState<[number, number]>([0, MAX_PRICE]);
  const [minInput, setMinInput] = useState('0');
  const [maxInput, setMaxInput] = useState(MAX_PRICE.toString());

  const brands = [
    { name: 'Nike', count: 1989 },
    { name: 'ALO', count: 1658 },
    { name: 'Gymshark', count: 1529 },
    { name: 'Coach', count: 1210 },
    { name: 'On Running', count: 883 },
    { name: 'Adidas', count: 848 },
  ];

  const categories = [
    { name: 'Sneakers', count: 421 },
    { name: 'Apparel', count: 320 },
    { name: 'Accessories', count: 154 },
  ];

  const toggleSelection = (item: string, list: string[], setList: (v: string[]) => void) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleSliderChange = (value: number | number[]) => {
    const val = value as [number, number];
    setPriceRange(val);
    setMinInput(val[0].toString());
    setMaxInput(val[1].toString());
  };

  const handlePriceGo = () => {
    let min = parseInt(minInput.replace(/\D/g, '')) || 0;
    let max = parseInt(maxInput.replace(/\D/g, '')) || MAX_PRICE;
    
    if (min > max) min = max;
    if (max > MAX_PRICE) max = MAX_PRICE;
    
    setPriceRange([min, max]);
    setMinInput(min.toString());
    setMaxInput(max.toString());
  };

  const SelectionList = ({ items, selected, onToggle }: { items: any[], selected: string[], onToggle: (n: string) => void }) => (
    <div className="space-y-3">
      {items.map((item) => (
        <label 
          key={item.name} 
          className="flex items-center group cursor-pointer space-x-3"
          onClick={(e) => {
            e.preventDefault();
            onToggle(item.name);
          }}
        >
          <div className={`w-4 h-4 border rounded-[3px] flex items-center justify-center transition-all ${
            selected.includes(item.name) ? 'bg-black border-black' : 'border-gray-300 group-hover:border-black'
          }`}>
            {selected.includes(item.name) && <Check size={10} className="text-white" strokeWidth={4} />}
          </div>
          <span className={`text-[13px] transition-colors ${
            selected.includes(item.name) ? 'text-black font-semibold' : 'text-gray-500 group-hover:text-black'
          }`}>
            {item.name} <span className="text-gray-400 font-normal">({item.count})</span>
          </span>
        </label>
      ))}
    </div>
  );

  return (
    <aside className="w-full lg:w-64 shrink-0 selection:bg-black selection:text-white">
      <div className="sticky top-[105px]">
        <h2 className="text-2xl font-black mb-4 text-black tracking-tight uppercase">Filters</h2>
        
        {/* Brand Section */}
        <FilterSection title="Brands" isOpenInitial={false}>
          <SelectionList 
            items={brands} 
            selected={selectedBrands} 
            onToggle={(name) => toggleSelection(name, selectedBrands, setSelectedBrands)} 
          />
        </FilterSection>

        {/* Price Section */}
        <FilterSection title="Price" isOpenInitial={false}>
          <div className="space-y-6 px-1 pb-2">
            <div className="flex items-center justify-between gap-3">
              <div className="relative">
                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-gray-400">Rs</span>
                <input 
                  type="text" 
                  value={minInput}
                  onChange={(e) => setMinInput(e.target.value)}
                  className="w-[75px] text-xs pl-7 pr-2 py-2 border border-gray-200 rounded outline-none focus:border-black transition-colors" 
                />
              </div>
              <button 
                onClick={handlePriceGo}
                className="bg-gray-100 px-3 py-2 text-[10px] text-black font-black uppercase rounded hover:bg-gray-200 transition-colors tracking-widest"
              >
                Go
              </button>
              <div className="relative">
                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-gray-400">Rs</span>
                <input 
                  type="text" 
                  value={maxInput}
                  onChange={(e) => setMaxInput(e.target.value)}
                  className="w-[85px] text-xs pl-7 pr-2 py-2 border border-gray-200 rounded outline-none focus:border-black transition-colors" 
                />
              </div>
            </div>

            <div className="space-y-4 px-1">
              <div className="flex justify-between text-[11px] font-bold tracking-widest uppercase text-gray-400">
                <span>Rs {priceRange[0].toLocaleString()}</span>
                <span>Rs {priceRange[1].toLocaleString()}</span>
              </div>
              <Slider
                range
                min={0}
                max={MAX_PRICE}
                value={priceRange}
                onChange={handleSliderChange}
                styles={{
                  track: { backgroundColor: 'black', height: 4 },
                  rail: { backgroundColor: '#f3f4f6', height: 4 },
                  handle: { 
                    borderColor: 'black', 
                    backgroundColor: 'white', 
                    opacity: 1,
                    width: 16,
                    height: 16,
                    marginTop: -6,
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }
                }}
              />
            </div>
          </div>
        </FilterSection>

        {/* Category Section */}
        <FilterSection title="Category" isOpenInitial={false}>
          <SelectionList 
            items={categories} 
            selected={selectedCategories} 
            onToggle={(name) => toggleSelection(name, selectedCategories, setSelectedCategories)} 
          />
        </FilterSection>
      </div>
    </aside>
  );
}
