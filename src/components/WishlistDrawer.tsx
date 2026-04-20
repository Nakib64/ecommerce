"use client";

import React from 'react';
import { X, Heart, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';

export default function WishlistDrawer() {
  const { isWishlistOpen, setIsWishlistOpen, wishlistItems, removeFromWishlist } = useWishlist();
  const { addItem, setIsCartOpen } = useCart();

  const handleAddToCart = (item: any) => {
    addItem({
      id: item.id.toString(),
      name: item.title,
      price: parseFloat(item.price.replace(/[^\d.-]/g, '')),
      image: item.image,
      quantity: 1,
    });
    // Optional: Close wishlist and show cart
    setIsWishlistOpen(false);
    setIsCartOpen(true);
  };

  return (
    <div className="fixed inset-0 z-100 pointer-events-none font-avenir">
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-[2px] z-90 transition-opacity duration-500 ease-out pointer-events-auto ${
          isWishlistOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsWishlistOpen(false)}
      />

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[500px] bg-white z-100 shadow-2xl transform transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] pointer-events-auto ${
        isWishlistOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full bg-white">
          
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <Heart size={20} strokeWidth={1.5} className="text-black" />
              <h2 className="text-lg font-bold tracking-tight uppercase">My Wishlist</h2>
              <span className="bg-black text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                {wishlistItems.length}
              </span>
            </div>
            <button 
              onClick={() => setIsWishlistOpen(false)}
              className="p-2 text-gray-400 hover:text-black transition-colors rounded-full hover:bg-gray-50"
            >
              <X size={22} strokeWidth={1.5} />
            </button>
          </div>

          {/* Wishlist Items */}
          <div className="flex-1 overflow-y-auto px-6 py-4 scrollbar-hide">
            {wishlistItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-60">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                  <Heart size={32} strokeWidth={1} className="text-gray-300" />
                </div>
                <p className="text-gray-500 text-sm mb-6 uppercase tracking-widest font-bold">Your wishlist is empty</p>
                <button 
                  onClick={() => setIsWishlistOpen(false)}
                  className="text-xs font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:opacity-70 transition-opacity"
                >
                  Discover Products
                </button>
              </div>
            ) : (
              <div className="space-y-8 py-4">
                {wishlistItems.map((item) => (
                  <div key={item.id} className="flex gap-5 group">
                    {/* Image */}
                    <div className="relative w-24 h-24 bg-gray-50 rounded-xl overflow-hidden shrink-0 group-hover:shadow-md transition-shadow">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-contain p-2 mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="text-sm font-semibold text-gray-900 leading-snug pr-4 line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-sm font-bold shrink-0">{item.price}</p>
                      </div>
                      
                      <div className="mt-auto flex items-center justify-between gap-4">
                        <button 
                          onClick={() => handleAddToCart(item)}
                          className="flex-1 bg-black text-white py-2.5 rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                        >
                          <ShoppingBag size={14} />
                          Add To Cart
                        </button>
                        <button 
                          onClick={() => removeFromWishlist(item.id)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors rounded-full hover:bg-gray-50"
                          title="Remove from wishlist"
                        >
                          <Trash2 size={16} strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {wishlistItems.length > 0 && (
            <div className="border-t border-gray-100 p-6 space-y-4 bg-gray-50/50">
              <button 
                onClick={() => setIsWishlistOpen(false)}
                className="w-full bg-white border border-gray-200 text-black py-4 rounded-sm text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
              >
                Continue Shopping
                <ArrowRight size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
