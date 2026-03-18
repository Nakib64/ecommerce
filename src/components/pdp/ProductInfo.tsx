"use client";

import React, { useState } from 'react';
import { ChevronDown, Check, Facebook, Twitter, Mail, Linkedin, Plus, Minus } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function ProductInfo() {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [shippingMethod, setShippingMethod] = useState<'10-20 Days' | '3-5 Days' | 'Next Day'>('Next Day');
  const [isSizeOpen, setIsSizeOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState('UK 7');

  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const handleAddToCart = () => {
    addItem({
      id: 'pdp-main', // In a real app, this would be dynamic
      name: "Adidas Hyperboost Edge 'Red White'",
      price: 22499,
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Sneakers_Vans_com_transpar%C3%AAncia.png/800px-Sneakers_Vans_com_transpar%C3%AAncia.png",
      quantity: quantity,
      size: selectedSize
    });
  };

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  return (
    <div className="w-full flex flex-col pt-2 lg:pt-6 font-avenir">
      <h1 className="text-[20px] md:text-[24px] font-medium leading-tight mb-2">Adidas Hyperboost Edge 'Red White'</h1>
      
      <div className="flex items-center gap-3 mb-2">
        <span className="font-semibold text-[16px] md:text-[18px]">₹22,499</span>
        <span className="text-gray-400 line-through text-[13px] md:text-[14px]">₹29,999</span>
        <span className="bg-black text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-sm">SALE</span>
      </div>

      <p className="text-[#333] text-[12px] md:text-[13px] mb-8">
        Get it for just <span className="font-bold text-[#00a86b]">INR 7,499</span> with HypeFly PayLater <span className="text-gray-400 cursor-pointer ml-1 inline-flex items-center justify-center w-3 h-3 border border-gray-400 rounded-full text-[8px]">i</span>
      </p>

      {/* Shipping Method Selector */}
      <div className="flex flex-col mb-6">
        <div className="text-[10px] text-gray-500 uppercase tracking-wide mb-2">Select Shipping Method:</div>
        <div className="flex items-center bg-gray-100 p-1 rounded-sm gap-1 mb-3">
          {['10-20 Days', '3-5 Days', 'Next Day'].map((method) => (
            <button
              key={method}
              onClick={() => setShippingMethod(method as any)}
              className={`flex-1 text-[11px] py-2 rounded-sm font-semibold transition-all ${
                shippingMethod === method 
                  ? 'bg-white border border-[#00a86b] text-[#00a86b] shadow-sm' 
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {method}
            </button>
          ))}
        </div>

        {/* Dynamic Shipping Banners */}
        {shippingMethod === 'Next Day' && (
          <div className="w-full flex flex-col gap-2">
            <div className="w-full bg-[#fff8e1] border border-[#ffe082] p-3 flex justify-between items-center rounded-sm">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-[#f57f17] uppercase flex items-center gap-1">
                  <span>⚡</span> Same Day Delivery
                </span>
                <span className="text-[11px] text-[#333]">Live in <span className="font-semibold text-[#f57f17]">Mumbai?</span> Get it today.</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[9px] text-[#f57f17] uppercase font-bold">Order Within</span>
                <span className="text-[12px] font-bold text-[#f57f17]">18 : 41 : 10</span>
              </div>
            </div>
            
            <div className="w-full bg-[#e8f5e9] border border-[#a5d6a7] p-3 flex items-center gap-3 rounded-sm">
              <span className="text-xl">🚚</span>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold text-[#2e7d32]">Ships today</span>
                <span className="text-[10px] text-[#2e7d32]">For India</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Size Dropdown */}
      <div className="relative mb-4">
        <div 
          onClick={() => setIsSizeOpen(!isSizeOpen)}
          className="w-full border border-gray-300 rounded-sm px-4 py-3 flex items-center justify-between cursor-pointer hover:border-gray-400 transition-colors"
        >
          <span className="text-[13px]">Size</span>
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-semibold">{selectedSize}</span>
            <ChevronDown size={14} className={`transition-transform duration-300 ${isSizeOpen ? 'rotate-180' : ''}`} />
          </div>
        </div>
        
        {/* Dropdown Options (Mock) */}
        {isSizeOpen && (
          <div className="absolute top-full left-0 w-full bg-white border border-gray-200 mt-1 z-20 shadow-lg rounded-sm max-h-[200px] overflow-y-auto">
            {['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'].map((size) => (
              <div 
                key={size}
                onClick={() => { setSelectedSize(size); setIsSizeOpen(false); }}
                className="px-4 py-2 text-[13px] hover:bg-gray-100 cursor-pointer flex justify-between items-center"
              >
                {size}
                {selectedSize === size && <Check size={14} />}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add to Cart Row */}
      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center border border-gray-300 rounded-sm h-[44px]">
          <button 
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-10 h-full flex items-center justify-center text-gray-400 hover:text-black transition-colors"
          >
            <Minus size={14} />
          </button>
          <div className="w-10 h-full flex items-center justify-center text-[13px] font-semibold border-x border-gray-300">
            {quantity}
          </div>
          <button 
            onClick={() => setQuantity(quantity + 1)}
            className="w-10 h-full flex items-center justify-center text-gray-400 hover:text-black transition-colors"
          >
            <Plus size={14} />
          </button>
        </div>
        <button 
          onClick={handleAddToCart}
          className="grow h-[44px] bg-[#1a1a1a] text-white text-[13px] font-bold uppercase rounded-sm hover:-translate-y-px transition-transform shadow-md"
        >
          Add to cart
        </button>
      </div>

      <div className="flex items-center justify-between text-[11px] text-gray-500 mb-8 px-2">
        <span className="flex items-center gap-1.5 cursor-pointer hover:text-black transition-colors"><span className="w-3 h-3 rounded-full border border-gray-500 flex items-center justify-center text-[8px]">?</span> Can't find your size?</span>
        <span className="flex items-center gap-1.5 cursor-pointer hover:text-black transition-colors"><span className="w-3 h-3 rounded-full border border-gray-500 flex items-center justify-center text-[8px] font-serif italic">i</span> Size Guide</span>
      </div>

      {/* Share Section */}
      <div className="flex items-center gap-3 mb-6 px-1">
        <span className="text-[12px] font-semibold">Share:</span>
        <div className="flex gap-2">
          <button className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"><Facebook size={12} fill="white" strokeWidth={0} /></button>
          <button className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"><Twitter size={12} fill="white" strokeWidth={0} /></button>
          {/* Mocking WhatsApp icon using a generic circle since react-icons was missing */}
          <button className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"><div className="w-3 h-3 border-2 border-white rounded-full flex items-center justify-center"><div className="w-1 h-1 bg-white rounded-full"></div></div></button>
          <button className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"><Linkedin size={12} fill="white" strokeWidth={0} /></button>
        </div>
      </div>

      {/* Accordions */}
      <div className="flex flex-col border-t border-gray-200 w-full mb-8">
        
        {/* Accordion 1: Verified Authentic */}
        <div className="border-b border-gray-200">
          <button 
            onClick={() => toggleAccordion('authentic')}
            className="w-full py-4 flex items-center justify-between focus:outline-none"
          >
            <div className="flex items-center gap-3">
              <span className="w-4 h-4 border border-black rounded-full flex items-center justify-center"><Check size={10} strokeWidth={3} /></span>
              <span className="text-[13px] font-semibold">Verified Authentic</span>
            </div>
            <div className="flex items-center gap-2 lg:gap-4">
              <span className="text-[11px] text-gray-500">Condition: <span className="text-[#00a86b] font-semibold">New</span></span>
              <ChevronDown size={16} className={`transition-transform duration-300 ${openAccordion === 'authentic' ? 'rotate-180' : ''}`} />
            </div>
          </button>
          <div className={`overflow-hidden transition-all duration-300 ${openAccordion === 'authentic' ? 'max-h-40 pb-4' : 'max-h-0'}`}>
            <p className="text-[12px] text-gray-500 leading-relaxed pl-7">Every item sold goes through a rigorous authentication process by our expert team. Your purchase is guaranteed 100% authentic.</p>
          </div>
        </div>

        {/* Accordion 2: Our Promise */}
        <div className="border-b border-gray-200">
          <button 
            onClick={() => toggleAccordion('promise')}
            className="w-full py-4 flex items-center justify-between focus:outline-none"
          >
            <div className="flex items-center gap-3">
              <span className="w-4 h-4 border border-black flex items-center justify-center font-bold text-[10px]">+</span>
              <span className="text-[13px] font-semibold">Our Promise</span>
            </div>
            <ChevronDown size={16} className={`transition-transform duration-300 ${openAccordion === 'promise' ? 'rotate-180' : ''}`} />
          </button>
          <div className={`overflow-hidden transition-all duration-300 ${openAccordion === 'promise' ? 'max-h-40 pb-4' : 'max-h-0'}`}>
            <p className="text-[12px] text-gray-500 leading-relaxed pl-7">We promise to deliver exactly what you ordered in perfect condition. We handle strict quality checks before shipping.</p>
          </div>
        </div>

        {/* Accordion 3: Shipping */}
        <div className="border-b border-gray-200">
          <button 
            onClick={() => toggleAccordion('shipping')}
            className="w-full py-4 flex items-center justify-between focus:outline-none"
          >
            <div className="flex items-center gap-3">
              <span className="text-[16px]">🚚</span>
              <span className="text-[13px] font-semibold">Shipping</span>
            </div>
            <ChevronDown size={16} className={`transition-transform duration-300 ${openAccordion === 'shipping' ? 'rotate-180' : ''}`} />
          </button>
          <div className={`overflow-hidden transition-all duration-300 ${openAccordion === 'shipping' ? 'max-h-40 pb-4' : 'max-h-0'}`}>
            <p className="text-[12px] text-gray-500 leading-relaxed pl-7">Fast and trackable shipping via premium courier partners. Next Day delivery available in select metro locations.</p>
          </div>
        </div>

      </div>

    </div>
  );
}
