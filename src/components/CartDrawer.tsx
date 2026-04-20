"use client";

import React from 'react';
import { X, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useGlobalSettings } from '@/hooks/useGlobalSettings';

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, cartItems, removeItem, updateQuantity, cartTotal } = useCart();
  const { data, isLoading } = useGlobalSettings();

  if (isLoading || !data) return null;

  const content = data.cart;

  return (
    <div className="fixed inset-0 z-100 pointer-events-none font-avenir">
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-[2px] z-90 transition-opacity duration-500 ease-out pointer-events-auto ${
          isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[500px] bg-white z-100 shadow-2xl transform transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] pointer-events-auto ${
        isCartOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full bg-white">
          
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <ShoppingBag size={20} strokeWidth={1.5} />
              <h2 className="text-lg font-bold tracking-tight uppercase">{content.title}</h2>
              <span className="bg-black text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                {cartItems.length}
              </span>
            </div>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-gray-400 hover:text-black transition-colors rounded-full hover:bg-gray-50"
            >
              <X size={22} strokeWidth={1.5} />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto px-6 py-4 scrollbar-hide">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-60">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                  <ShoppingBag size={32} strokeWidth={1} className="text-gray-300" />
                </div>
                <p className="text-gray-500 text-sm mb-6">{content.emptyMessage}</p>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="text-xs font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:opacity-70 transition-opacity"
                >
                  {content.startShoppingLabel}
                </button>
              </div>
            ) : (
              <div className="space-y-8 py-4">
                {cartItems.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="flex gap-5 group">
                    {/* Image */}
                    <div className="relative w-24 h-24 bg-gray-50 rounded-xl overflow-hidden shrink-0 group-hover:shadow-md transition-shadow">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-contain p-2 mix-blend-multiply"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="text-sm font-semibold text-gray-900 leading-snug pr-4 line-clamp-2">
                          {item.name}
                        </h3>
                        <p className="text-sm font-bold shrink-0">₹{item.price.toLocaleString()}</p>
                      </div>
                      
                      {item.size && (
                        <p className="text-[11px] text-gray-400 uppercase tracking-wider mb-auto">
                          Size: <span className="text-gray-900 font-medium">{item.size}</span>
                        </p>
                      )}

                      <div className="flex items-center justify-between mt-4">
                        {/* Quantity Controls */}
                        <div className="flex items-center border border-gray-200 rounded-sm overflow-hidden">
                          <button 
                            onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                            className="p-1 px-2 hover:bg-gray-50 text-gray-400 hover:text-black transition-colors"
                          >
                            <Minus size={12} strokeWidth={2.5} />
                          </button>
                          <span className="text-xs font-bold min-w-[24px] text-center">
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                            className="p-1 px-2 hover:bg-gray-50 text-gray-400 hover:text-black transition-colors"
                          >
                            <Plus size={12} strokeWidth={2.5} />
                          </button>
                        </div>

                        <button 
                          onClick={() => removeItem(item.id, item.size)}
                          className="text-[11px] text-gray-400 hover:text-red-600 transition-colors uppercase font-bold tracking-tighter"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="border-t border-gray-100 p-6 space-y-4 bg-gray-50/50">
              <div className="flex justify-between items-center px-1">
                <span className="text-sm font-medium text-gray-500 tracking-tight">{content.subtotalLabel}</span>
                <span className="text-xl font-bold">₹{cartTotal.toLocaleString()}</span>
              </div>
              <p className="text-[11px] text-gray-400 text-center italic">
                {content.disclaimer}
              </p>
              <div className="space-y-3 pt-2">
                <Link 
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full bg-[#1a1a1a] text-white py-4 rounded-sm text-xs font-bold uppercase tracking-[0.2em] hover:bg-black transition-all shadow-lg hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2 group"
                >
                  {content.checkoutLabel}
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="w-full bg-white border border-gray-200 text-black py-4 rounded-sm text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-50 transition-colors"
                >
                  {content.continueShoppingLabel}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
