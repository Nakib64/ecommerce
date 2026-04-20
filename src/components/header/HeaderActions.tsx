"use client";

import React from 'react';
import { User, ShoppingBag, Heart, Search } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

import Link from 'next/link';

interface HeaderActionsProps {
  onWishlistOpen: () => void;
  onAuthModalOpen: () => void;
  onCartOpen: () => void;
  isLoggedIn: boolean;
}

const HeaderActions = React.memo(({ 
  onWishlistOpen, 
  onAuthModalOpen, 
  onCartOpen, 
  isLoggedIn 
}: HeaderActionsProps) => {
  const { cartCount } = useCart();
  const { wishlistItems } = useWishlist();
  const wishlistCount = wishlistItems.length;

  return (
    <div className="flex items-center gap-6 justify-end lg:w-48 z-10">
      <Link href="/search" aria-label="Search" className="hover:opacity-70 hover:scale-110 transition-all text-black">
        <Search className="w-[22px] h-[22px]" strokeWidth={1.5} />
      </Link>
      <button 
        onClick={onWishlistOpen}
        aria-label="Wishlist" 
        className="hover:opacity-70 hover:scale-110 transition-all relative text-black"
      >
        <Heart size={22} strokeWidth={1.5} />
        {wishlistCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-black text-white text-[9px] min-w-[16px] h-[16px] rounded-full flex items-center justify-center font-bold px-1 ring-2 ring-white">
            {wishlistCount}
          </span>
        )}
      </button>
      <button 
        aria-label="Account" 
        className="hover:opacity-70 hover:scale-110 transition-all text-black"
        onClick={() => isLoggedIn ? window.location.href = '/dashboard' : onAuthModalOpen()}
      >
        <User size={22} strokeWidth={1.5} />
      </button>
      <button 
        aria-label="Cart" 
        className="hover:opacity-70 hover:scale-110 transition-all relative text-black focus:outline-none p-2"
        onClick={onCartOpen}
      >
        <ShoppingBag size={22} strokeWidth={1.5} />
        {cartCount > 0 && (
          <span className="absolute top-[2px] right-[2px] bg-[#B51F29] text-white text-[10px] min-w-[18px] h-[18px] rounded-full flex items-center justify-center font-bold px-1 ring-2 ring-white shadow-sm">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  );
});

HeaderActions.displayName = 'HeaderActions';

export default HeaderActions;
