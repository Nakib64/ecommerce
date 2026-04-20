"use client";

import React from 'react';
import { Search, Filter as FilterIcon } from 'lucide-react';
import { CATEGORY_OPTIONS } from './constants';

interface OrderFilterProps {
  search: string;
  onSearchChange: (val: string) => void;
  onFetch: () => void;
}

export default function OrderFilter({ search, onSearchChange, onFetch }: OrderFilterProps) {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-wrap lg:flex-nowrap items-end gap-6">
      <div className="flex-1 min-w-[300px] space-y-3">
        <label className="text-[13px] font-bold text-gray-900">What are you looking for?</label>
        <div className="relative group">
          <Search 
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#3d5af1] transition-colors" 
            size={18} 
          />
          <input 
            type="text"
            placeholder="Search for category, name, company, etc"
            value={search}
            onChange={e => onSearchChange(e.target.value)}
            className="w-full h-12 pl-12 pr-4 bg-gray-50/50 border border-gray-100 rounded-xl text-[14px] outline-none focus:bg-white focus:border-[#3d5af1] focus:ring-4 focus:ring-blue-500/5 transition-all"
          />
        </div>
      </div>

      <div className="w-full sm:w-48 space-y-3">
        <label className="text-[13px] font-bold text-gray-900">Category</label>
        <div className="relative">
           <select className="w-full h-12 px-4 bg-gray-50/50 border border-gray-100 rounded-xl text-[14px] outline-none focus:bg-white focus:border-[#3d5af1] appearance-none cursor-pointer pr-10">
             {CATEGORY_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
           </select>
           <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
             {/* Replace with icon if needed, using standard select appearance-none logic from page */}
             <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
           </span>
        </div>
      </div>

      <button 
         onClick={onFetch}
         className="h-12 w-12 flex items-center justify-center bg-gray-100 rounded-xl text-[#3d5af1] hover:bg-gray-200 transition-colors"
      >
        <FilterIcon size={18} />
      </button>

      <button 
         onClick={onFetch}
         className="px-10 h-12 bg-[#3d5af1] text-white rounded-xl text-[13px] font-black uppercase tracking-widest hover:translate-y-[-1px] active:scale-95 transition-all shadow-lg shadow-blue-500/10"
      >
        Search
      </button>
    </div>
  );
}
