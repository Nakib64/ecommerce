"use client";

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const SORT_OPTIONS = [
  { label: 'Newest First', value: 'newest' },
  { label: 'Price: Low to High', value: 'price:asc' },
  { label: 'Price: High to Low', value: 'price:desc' },
  { label: 'Name: A-Z', value: 'name:asc' },
];

interface SortMenuProps {
  sortBy: string;
  setSortBy: (val: string) => void;
}

export default function SortMenu({ sortBy, setSortBy }: SortMenuProps) {
  const [isSortOpen, setIsSortOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsSortOpen(!isSortOpen)}
        className="flex items-center gap-3 bg-white border border-gray-100 px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all active:scale-95"
      >
        <span className="text-[11px] font-black uppercase tracking-widest text-[#aaa]">Sort by</span>
        <span className="text-[11px] font-black uppercase tracking-widest text-black">
          {SORT_OPTIONS.find(o => o.value === sortBy)?.label}
        </span>
        <ChevronDown size={14} className={`transition-transform duration-300 ${isSortOpen ? 'rotate-180' : ''}`} />
      </button>

      {isSortOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsSortOpen(false)} />
          <div className="absolute top-full right-0 mt-4 w-64 bg-white border border-gray-100 shadow-2xl rounded-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
            {SORT_OPTIONS.map((option) => (
              <button
                key={option.value}
                onClick={() => { setSortBy(option.value); setIsSortOpen(false); }}
                className={`w-full text-left px-5 py-3.5 text-[11px] font-bold uppercase tracking-tighter rounded-xl transition-colors ${sortBy === option.value ? 'bg-black text-white' : 'hover:bg-gray-50 text-gray-600'}`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
