"use client";

import Link from 'next/link';
import { Search, User, ShoppingBag, Menu, X, ChevronDown, ChevronRight } from 'lucide-react';
import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import AuthModal from './AuthModal';

// --- DATA TYPES ---
type DropdownItem = {
  label: string;
  href?: string;
  isRed?: boolean;
  isBold?: boolean;
  subItems?: DropdownItem[];
};

// --- DATA MANIFEST ---
const navItemsList: { label: string; subItems?: DropdownItem[], isBold?: boolean }[] = [
  { label: "BIG PAYDAY SALE", isBold: true, subItems: [{ label: "Shop All Sale", href: "/collections/all", isRed: true, isBold: true }] },
  { label: "Sneakers", subItems: [
      { label: "All Sneakers", href: "/collections/all" },
      { label: "Outlet - Under ₹10,000", href: "/collections/all", isRed: true, isBold: true },
      { label: "Instant Shipping", href: "/collections/all" },
      { label: "Latest Drops!", href: "/collections/all", isRed: true, isBold: true },
      { label: "Yeezys", subItems: [ { label: "Yeezy 350", href: "/collections/all" }, { label: "Yeezy 500", href: "/collections/all" } ] },
      { label: "Jordans", subItems: [ { label: "Air Jordan 1", href: "/collections/all" }, { label: "Air Jordan 4", href: "/collections/all" } ] },
    ]
  },
  { label: "Running", subItems: [{ label: "Shop All Running", href: "/collections/all" }, { label: "Hoka", href: "/collections/all" }] },
  { label: "Apparel", subItems: [{ label: "Tees", href: "/collections/all" }, { label: "Hoodies", href: "/collections/all" }] },
  { label: "Whoop", subItems: [{ label: "Whoop 4.0", href: "/collections/all" }] },
  { label: "Watches", subItems: [{ label: "G-Shock", href: "/collections/all" }] },
];

// --- DESKTOP RECURSIVE RENDERERS ---
const DesktopDropdownSubItem = ({ item }: { item: DropdownItem }) => {
  if (!item.subItems) {
    return (
      <Link href={item.href || "/collections/all"} className={`block px-5 py-[7px] text-[14px] whitespace-nowrap transition-colors duration-200 ${item.isRed ? 'text-[#B51F29]' : 'text-[#444]'} ${item.isBold ? 'font-bold' : 'font-medium hover:font-semibold'} hover:bg-gray-50`}>
        {item.label}
      </Link>
    );
  }

  return (
    <div className="relative group/nested flex w-full">
      <div className="w-full flex items-center justify-between px-5 py-[7px] text-[14px] font-medium text-[#444] hover:text-black hover:bg-gray-50 transition-colors cursor-pointer">
        {item.label} <ChevronRight size={14} className="text-gray-400 group-hover/nested:text-black" />
      </div>
      
      <div className="absolute top-0 left-[100%] ml-[-5px] bg-white shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-gray-100/50 rounded-lg py-3 min-w-[200px] opacity-0 translate-x-2 pointer-events-none group-hover/nested:opacity-100 group-hover/nested:translate-x-0 group-hover/nested:pointer-events-auto transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] z-50">
        {item.subItems.map((sub, i) => <DesktopDropdownSubItem key={i} item={sub} />)}
      </div>
    </div>
  );
};

// --- MOBILE RECURSIVE RENDERERS ---
const MobileAccordionItem = ({ item, onClose }: { item: DropdownItem, onClose: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  if (!item.subItems) {
    return (
      <Link 
        href={item.href || "/collections/all"} 
        onClick={onClose}
        className={`w-full block py-[10px] text-[14px] transition-colors ${item.isRed ? 'text-[#B51F29]' : 'text-[#555] hover:text-black'} ${item.isBold ? 'font-bold' : 'font-normal'}`}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="w-full flex flex-col border-b border-gray-100/40 last:border-b-0">
      <button 
        onClick={(e) => { e.preventDefault(); setIsOpen(!isOpen); }} 
        className={`w-full flex items-center justify-between py-[12px] text-[14px] font-medium transition-colors ${item.isRed ? 'text-[#B51F29]' : 'text-[#444] hover:text-black'}`}
      >
        <span>{item.label}</span>
        <ChevronRight size={16} strokeWidth={1.5} className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`} />
      </button>
      {isOpen && (
        <div className="flex flex-col pl-4 pb-2 animate-in fade-in slide-in-from-top-2 duration-300">
          {item.subItems.map((sub, i) => <MobileAccordionItem key={i} item={sub} onClose={onClose} />)}
        </div>
      )}
    </div>
  );
};

// --- HEADER COMPONENT ---
export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();
  
  return (
    <header className="sticky top-0 z-40 w-full bg-white h-[85px] px-4 md:px-8 xl:px-[4vw] flex items-center justify-between border-b border-gray-100 font-avenir">
      
      {/* Mobile Menu Overlay System */}
      <div className="fixed inset-0 z-150 lg:hidden pointer-events-none">
        <div 
          className={`absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity duration-500 ease-out pointer-events-auto ${
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`} 
          onClick={() => setIsMobileMenuOpen(false)} 
        />
        <div className={`absolute left-0 top-0 bottom-0 w-[85vw] sm:w-[380px] bg-white transform transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] flex flex-col shadow-2xl pointer-events-auto ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
            <div className="border-[1.5px] border-black px-[10px] py-[4px] flex flex-col items-center justify-center bg-white">
               <span className="font-extrabold text-[15px] leading-none tracking-[-0.01em]">HYPE FLY</span>
               <span className="text-[8px] font-medium tracking-[0.2em] mt-px text-[#333]">India</span>
            </div>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 hover:text-black transition-colors bg-gray-50 rounded-full p-2">
              <X size={20} strokeWidth={2} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-2 pb-20">
             {navItemsList.map((nav, i) => (
               <div key={i} className="w-full flex flex-col border-b border-gray-100/60">
                 {nav.subItems ? (
                    <MobileAccordionItem item={nav} onClose={() => setIsMobileMenuOpen(false)} />
                 ) : (
                   <Link href="/collections/all" className={`w-full block py-[18px] text-[14.5px] uppercase tracking-wide ${nav.isBold ? 'font-bold' : 'font-medium'} text-[#333]`} onClick={() => setIsMobileMenuOpen(false)}>
                     {nav.label}
                   </Link>
                 )}
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Mobile Menu Toggle Icon */}
      <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden text-black hover:opacity-70 transition-opacity p-2">
        <Menu strokeWidth={1.5} size={26} />
      </button>

      {/* Logo */}
      <div className="flex items-center justify-center absolute left-1/2 -translate-x-1/2 lg:relative lg:left-0 lg:translate-x-0 lg:justify-start lg:w-48 z-10">
        <Link href="/" className="inline-flex items-center justify-center group">
          <div className="border-2 border-black px-[12px] py-[6px] pb-[4px] flex flex-col items-center justify-center bg-white group-hover:bg-gray-50 transition-colors">
             <span className="font-black text-[19px] leading-none tracking-[-0.01em]">HYPE FLY</span>
             <span className="text-[10px] font-bold tracking-[0.2em] mt-px text-[#333]">India</span>
          </div>
        </Link>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden lg:flex items-center justify-center flex-1 gap-[1.8vw] mt-1 relative left-4 h-full">
        {navItemsList.map((nav, i) => (
          <div key={i} className="relative group/nav h-full flex items-center cursor-pointer">
            <div className={`flex items-center gap-1 ${nav.isBold ? 'font-bold uppercase text-[14.5px]' : 'font-medium text-[15px]'} text-black transition-all duration-300 ease-out group-hover/nav:[text-shadow:0.2px_0.2px_0_rgb(0_0_0/100%)]`}>
              <span className="relative py-1">
                {nav.label}
                <div className="absolute bottom-0 left-0 w-full h-[1.5px] bg-black origin-left transition-transform duration-300 scale-x-0 group-hover/nav:scale-x-100" />
              </span>
              {nav.subItems && (
                <ChevronDown size={14} strokeWidth={2} className="text-gray-400 mt-[2px] group-hover/nav:-rotate-180 transition-transform duration-300 ease-out" />
              )}
            </div>
            
            {nav.subItems && (
              <div className={`absolute top-[85px] ${nav.label === 'Sneakers' ? 'left-[-40px]' : 'left-1/2 -translate-x-1/2'} bg-white shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-gray-100/50 rounded-b-lg py-4 min-w-[240px] opacity-0 translate-y-3 pointer-events-none group-hover/nav:opacity-100 group-hover/nav:translate-y-0 group-hover/nav:pointer-events-auto transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] z-50`}>
                {nav.subItems.map((sub, j) => <DesktopDropdownSubItem key={j} item={sub} />)}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Icons */}
      <div className="flex items-center gap-6 justify-end lg:w-48 z-10">
        
        <button 
          aria-label="Account" 
          className="hover:opacity-70 hover:scale-110 transition-all  text-black"
          onClick={() => setIsAuthModalOpen(true)}
        >
          <User size={22} strokeWidth={1.5} />
        </button>
        <button 
          aria-label="Cart" 
          className="hover:opacity-70 hover:scale-110 transition-all relative text-black focus:outline-none p-2"
          onClick={() => setIsCartOpen(true)}
        >
          <ShoppingBag size={22} strokeWidth={1.5} />
          {cartCount > 0 && (
            <span className="absolute top-[2px] right-[2px] bg-[#B51F29] text-white text-[10px] min-w-[18px] h-[18px] rounded-full flex items-center justify-center font-bold px-1 ring-2 ring-white shadow-sm">
              {cartCount}
            </span>
          )}
        </button>
      </div>
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </header>
  );
}
