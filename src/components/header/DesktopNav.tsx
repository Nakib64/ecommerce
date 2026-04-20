"use client";

import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import React from 'react';
import { NavigationItem } from '@/types';

const NavItem = React.memo(({ nav }: { nav: NavigationItem }) => {
  return (
    <div className="relative group/nav h-full flex items-center cursor-pointer">
      <Link href={nav.href || '#'} className="flex items-center gap-1 font-medium text-[15px] text-black transition-all duration-300 ease-out group-hover/nav:[text-shadow:0.2px_0.2px_0_rgb(0_0_0/100%)]">
        <span className={`relative py-1 uppercase text-[14.5px] ${nav.is_bold ? 'font-black' : 'font-bold'} ${nav.is_red ? 'text-red-500' : ''}`}>
          {nav.label}
          <div className="absolute bottom-0 left-0 w-full h-[1.5px] bg-black origin-left transition-transform duration-300 scale-x-0 group-hover/nav:scale-x-100" />
        </span>
        {nav.children && nav.children.length > 0 && (
          <ChevronDown size={14} strokeWidth={2} className="text-gray-400 mt-[2px] group-hover/nav:-rotate-180 transition-transform duration-300 ease-out" />
        )}
      </Link>
      
      {nav.children && nav.children.length > 0 && (
        <div className={`absolute top-[85px] left-1/2 -translate-x-1/2 bg-white shadow-[0_10px_40px_rgba(0,0_0,0.08)] border border-gray-100/50 rounded-b-lg py-4 min-w-[200px] opacity-0 translate-y-2 pointer-events-none group-hover/nav:opacity-100 group-hover/nav:translate-y-0 group-hover/nav:pointer-events-auto transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] z-50`}>
          {nav.children.map((child, j) => (
            <Link 
              key={j}
              href={child.href || '#'} 
              className={`block px-5 py-[7px] text-[14px] whitespace-nowrap transition-colors duration-200 text-[#444] font-medium hover:font-semibold hover:bg-gray-50 hover:text-black ${child.is_bold ? 'font-black' : ''} ${child.is_red ? '!text-red-500 hover:!text-red-600' : ''}`}
            >
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
});

NavItem.displayName = 'NavItem';

const DesktopNav = React.memo(({ navigation }: { navigation: NavigationItem[] }) => {
  return (
    <nav className="hidden lg:flex items-center justify-center flex-1 gap-[1.8vw] mt-1 relative left-4 h-full">
      {navigation?.map((nav, i) => (
        <NavItem key={i} nav={nav} />
      ))}
    </nav>
  );
});

DesktopNav.displayName = 'DesktopNav';

export default DesktopNav;
