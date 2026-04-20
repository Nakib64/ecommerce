"use client";

import React from 'react';
import Link from 'next/link';
import { MoveLeft, HelpCircle, ShoppingBag, Search } from 'lucide-react';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TopBar from '@/components/TopBar';

export default function NotFound() {
  return (
    <CartProvider>
      <WishlistProvider>
        <div className="min-h-screen flex flex-col bg-white font-avenir">
          <TopBar />
          <Header />
          
          <main className="flex-1 flex flex-col items-center justify-center px-4 py-32 text-center">
            {/* Visual Element */}
            <div className="relative mb-12">
              <span className="text-[120px] md:text-[200px] font-black text-gray-50 leading-none select-none">404</span>
              <div className="absolute inset-0 flex items-center justify-center">
                <HelpCircle size={48} strokeWidth={1} className="text-black/80" />
              </div>
            </div>

            {/* Text Content */}
            <div className="max-w-md mx-auto space-y-6">
              <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-gray-900 italic">
                Lost In The Hype?
              </h1>
              <p className="text-sm md:text-base text-gray-500 font-medium leading-relaxed">
                The page you're looking for has moved to a secret drop or doesn't exist anymore. Don't worry, your style is still on point.
              </p>
            </div>

            {/* Actions */}
            <div className="mt-12 flex flex-col sm:flex-row items-center gap-4">
              <Link 
                href="/"
                className="w-full sm:w-auto bg-black text-white px-8 py-4 rounded-full text-xs font-black uppercase tracking-[0.2em] hover:bg-gray-800 transition-all shadow-xl hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2"
              >
                <MoveLeft size={16} />
                Back To Base
              </Link>
              <Link 
                href="/collections/sneakers"
                className="w-full sm:w-auto bg-white border border-gray-200 text-black px-8 py-4 rounded-full text-xs font-black uppercase tracking-[0.2em] hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag size={16} />
                Latest Drops
              </Link>
            </div>

            {/* Suggestion */}
            <div className="mt-20 pt-10 border-t border-gray-100 w-full max-w-sm">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Try searching instead</p>
              <Link 
                href="/search"
                className="inline-flex items-center gap-2 text-sm font-bold text-black hover:opacity-70 transition-opacity"
              >
                <Search size={14} />
                Open Global Search
              </Link>
            </div>
          </main>

          <Footer />
        </div>
      </WishlistProvider>
    </CartProvider>
  );
}
