"use client";

import React from 'react';

export default function ProductChildcategoriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col">
        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Product Childcategories</h2>
        <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">Management and configuration</p>
      </div>
      
      <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm min-h-[400px] flex items-center justify-center">
        <div className="text-center space-y-2">
          <div className="text-gray-200">
             <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
          </div>
          <p className="text-gray-400 font-medium text-sm italic">This module is under development.</p>
        </div>
      </div>
    </div>
  );
}
