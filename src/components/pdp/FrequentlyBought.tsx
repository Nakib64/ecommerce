"use client";

import React, { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function FrequentlyBought({ currentProduct }: { currentProduct?: any }) {
  const { addItem } = useCart();

  const BUNDLE_PRODUCTS = [
    {
      id: currentProduct?.id || 'pdp-main',
      name: currentProduct?.name || "Adidas Hyperboost Edge 'Red White'",
      price: currentProduct ? parseFloat(currentProduct.price) : 22499,
      image: currentProduct?.images?.[0] || "/products/product1.png",
      size: 'UK 7'
    },
    {
      id: 'bundle-stanley',
      name: 'Stanley Tumbler Mug "Mist" 40 Oz',
      price: 6999,
      originalPrice: 9999,
      image: "/products/product2.png",
      isSale: true
    },
    {
      id: 'bundle-popmart',
      name: 'Pop Mart Labubu The Monsters Have A Seat Vinyl Plush',
      price: 1999,
      originalPrice: 5999,
      image: "/products/product3.png",
      isSale: true
    },
    {
      id: 'bundle-backpack',
      name: 'HypeFly Premium Essential Backpack',
      price: 4499,
      image: "/products/product4.png",
      size: 'Standard'
    }
  ];

  const [selectedIds, setSelectedIds] = useState<string[]>(BUNDLE_PRODUCTS.map(p => p.id));

  const toggleSelection = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const selectedProducts = BUNDLE_PRODUCTS.filter(p => selectedIds.includes(p.id));
  const totalPrice = selectedProducts.reduce((sum, p) => sum + p.price, 0);

  const handleAddBundle = () => {
    selectedProducts.forEach(product => {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
        size: product.size
      });
    });
  };

  return (
    <div className="w-full mb-20 md:mb-32 flex flex-col font-avenir">
      
      {/* Title Divider */}
      <div className="flex items-center gap-6 mb-12 w-full">
        <div className="h-px bg-gray-100 grow"></div>
        <h2 className="text-xs md:text-sm font-black tracking-[0.3em] text-[#1a1a1a] uppercase">Frequently Bought Together</h2>
        <div className="h-px bg-gray-100 grow"></div>
      </div>

      <div className="flex flex-col xl:flex-row items-center xl:items-stretch gap-10 xl:gap-0">
        
        {/* Bundled Items Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 flex-1 gap-3 md:gap-4 px-4 md:px-0">
          {BUNDLE_PRODUCTS.map((product) => (
            <div 
              key={product.id}
              className={`flex flex-col items-center p-3 md:p-4 rounded-xl transition-all duration-300 cursor-pointer group border ${
                selectedIds.includes(product.id) 
                  ? 'bg-white border-gray-100 shadow-sm' 
                  : 'opacity-40 grayscale-[0.5] border-transparent'
              }`}
              onClick={() => toggleSelection(product.id)}
            >
              <div className="relative w-full aspect-square bg-[#f9f9f9] rounded-lg flex items-center justify-center mb-4 group-hover:shadow-sm transition-shadow">
                {/* Checkbox Overlay */}
                <div className={`absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                  selectedIds.includes(product.id) ? 'bg-[#00a86b] scale-110 shadow-md' : 'bg-gray-200'
                }`}>
                  {selectedIds.includes(product.id) && <Check size={11} strokeWidth={4} className="text-white" />}
                </div>

                {product.isSale && (
                  <span className="absolute top-2 left-2 bg-[#e21b22] text-white text-[8px] font-black px-1.5 py-0.5 rounded-sm z-10 uppercase tracking-tighter">Sale</span>
                )}
                
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-[80%] h-[80%] object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105" 
                  onError={(e) => { e.currentTarget.src = 'https://placehold.co/400x400/f8f9fa/a0aec0/png?text=Unavailable'; }}
                />
              </div>
              
              <h3 className="text-[10px] md:text-[12px] font-bold text-center mb-1.5 line-clamp-1 h-4 px-1 tracking-tight group-hover:text-black transition-colors">{product.name}</h3>
              
              <div className="flex flex-col items-center gap-0.5">
                <p className="text-[12px] md:text-[13px] font-black tracking-tighter text-[#00a86b]">₹{product.price.toLocaleString()}</p>
                {product.originalPrice && (
                  <p className="text-[9px] text-gray-400 line-through font-medium tracking-tight">₹{product.originalPrice.toLocaleString()}</p>
                )}
              </div>

              {product.size && (
                <div className="mt-2 text-[9px] bg-gray-50 text-gray-500 px-2 py-0.5 rounded-full font-bold uppercase tracking-widest border border-gray-100">
                  {product.size}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Total Summary Block */}
        <div className="flex flex-col items-center xl:items-start justify-center px-10 xl:border-l xl:border-gray-100 xl:ml-10 min-w-[280px]">
          <div className="mb-6 text-center xl:text-left">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-1">Bundle Total</p>
            <p className="text-3xl font-black tracking-tighter text-[#00a86b]">
              ₹{totalPrice.toLocaleString()}
            </p>
            <p className="text-[11px] text-[#00a86b] font-bold mt-1">
              Saving ₹{(BUNDLE_PRODUCTS.filter(p => selectedIds.includes(p.id)).reduce((s, p) => s + (p.originalPrice ? p.originalPrice - p.price : 0), 0)).toLocaleString()} today!
            </p>
          </div>

          <button 
            onClick={handleAddBundle}
            disabled={selectedIds.length === 0}
            className="w-full bg-[#1a1a1a] text-white py-4 px-8 rounded-sm text-[11px] font-black uppercase tracking-[0.2em] hover:bg-black transition-all shadow-[0_10px_30px_rgba(0,0,0,0.1)] hover:-translate-y-1 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            Add All To Cart
          </button>
          
          <p className="text-[10px] text-gray-400 mt-4 text-center xl:text-left uppercase tracking-widest font-bold">
            {selectedIds.length} item{selectedIds.length !== 1 ? 's' : ''} selected
          </p>
        </div>

      </div>
    </div>
  );
}
