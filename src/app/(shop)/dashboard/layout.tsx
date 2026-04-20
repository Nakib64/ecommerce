"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Heart, 
  Settings, 
  LogOut, 
  ChevronRight,
  Gift
} from 'lucide-react';
import { useGlobalSettings } from '@/hooks/useGlobalSettings';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data: settings } = useGlobalSettings();

  const data = {
    ui: {
      dashboardHeader: settings?.dashboard?.welcome?.replace('{name}', '') || "MY ACCOUNT",
      logout: "LOGOUT"
    },
    user: {
      initials: "U",
      name: "User",
      email: "user@example.com"
    },
    sidebar: [
      { label: 'Overview', href: '/dashboard' },
      { label: 'Orders', href: '/dashboard/orders' },
      { label: 'Wishlist', href: '/dashboard/wishlist' },
      { label: 'Settings', href: '/dashboard/settings' }
    ]
  };

  const getIcon = (label: string) => {
    switch (label) {
      case 'Overview': return <LayoutDashboard size={20} />;
      case 'Orders': return <ShoppingBag size={20} />;
      case 'Wishlist': return <Heart size={20} />;
      case 'Rewards': return <Gift size={20} />;
      case 'Settings': return <Settings size={20} />;
      default: return <LayoutDashboard size={20} />;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#f8f9fa] font-avenir">
      {/* Sidebar */}
      <aside className="w-full lg:w-72 bg-white border-r border-gray-100 flex flex-col pt-12 pb-8 px-6">
        <div className="mb-10 px-2">
           <h2 className="text-[12px] font-black uppercase tracking-[0.3em] text-gray-400 mb-6">{data.ui.dashboardHeader}</h2>
           <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white font-bold text-xl uppercase">
                 {data.user.initials}
              </div>
              <div>
                 <p className="font-bold text-black uppercase tracking-tight">{data.user.name}</p>
                 <p className="text-xs text-gray-500 font-medium">{data.user.email}</p>
              </div>
           </div>
        </div>

        <nav className="flex-1 space-y-1">
          {data.sidebar.map((item: any) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={`flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-300 group ${
                  isActive 
                    ? 'bg-black text-white shadow-lg shadow-black/10' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-black'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className={`transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                    {getIcon(item.label)}
                  </span>
                  <span className="text-[14px] font-bold uppercase tracking-widest">{item.label}</span>
                </div>
                {isActive && <ChevronRight size={16} />}
              </Link>
            );
          })}
        </nav>

        <button className="mt-8 flex items-center gap-4 px-4 py-3.5 rounded-xl text-red-500 hover:bg-red-50 transition-all duration-300 w-full font-bold uppercase tracking-widest text-[14px]">
          <LogOut size={20} />
          <span>{data.ui.logout}</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 lg:p-16 max-w-[1400px]">
        {children}
      </main>
    </div>
  );
}
