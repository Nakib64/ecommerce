"use client";

import React from 'react';
import { Search, Bell, ChevronDown, Menu } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function AdminHeader() {
  const pathname = usePathname();
  
  const getPageTitle = (path: string) => {
    const parts = path.split('/').filter(Boolean);
    if (parts.length === 0 || (parts.length === 1 && parts[0] === 'admin')) return 'Dashboard';
    
    // Convert e.g. "admin/orders" -> "Orders"
    const lastPart = parts[parts.length - 1];
    return lastPart.charAt(0).toUpperCase() + lastPart.slice(1).replace(/-/g, ' ');
  };

  return (
    <header className="h-20 flex items-center justify-between px-8 bg-white z-40 sticky top-0">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-[14px] font-medium text-gray-900">
        <span className="text-gray-400">Dashboards</span>
        <span className="text-gray-300 mx-1">&gt;</span>
        <span className="font-bold">{getPageTitle(pathname)}</span>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-6">
        {/* Notifications */}
        <button className="relative w-10 h-10 flex items-center justify-center text-gray-400 hover:bg-gray-50 rounded-xl transition-all">
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-4 h-4 bg-red-500 rounded-full border-2 border-white text-[9px] font-black text-white flex items-center justify-center">10</span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-4 pl-6 border-l border-gray-100 cursor-pointer group">
          <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg shadow-blue-500/10 ring-2 ring-blue-50">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="hidden sm:block">
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-bold text-gray-900">Ahmed Istiaq Khan</span>
              <ChevronDown size={14} className="text-gray-400 group-hover:translate-y-0.5 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
