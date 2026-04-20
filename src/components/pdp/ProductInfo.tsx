"use client";

import React, { useState } from 'react';
import { ChevronDown, Check, Facebook, Twitter, Mail, Linkedin, Plus, Minus, Heart, Star, Tag, MessageCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

export default function ProductInfo({ product, specs }: { product?: any, specs?: any }) {
  const { addItem } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [isSizeOpen, setIsSizeOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState('UK 7');

  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const isFav = product?.id ? isInWishlist(product.id) : false;

  const handleWishlist = () => {
    if (isFav && product?.id) {
      removeFromWishlist(product.id);
    } else if (product) {
      addToWishlist({
        id: product.id,
        slug: product.slug || "",
        title: product.name,
        price: product.price,
        image: product.images?.[0] || "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Sneakers_Vans_com_transpar%C3%AAncia.png/800px-Sneakers_Vans_com_transpar%C3%AAncia.png"
      });
    }
  };

  const handleAddToCart = () => {
    addItem({
      id: product?.id || 'pdp-main',
      name: product?.name || "Adidas Hyperboost Edge 'Red White'",
      price: product ? parseFloat(product.price) : 22499,
      image: product?.images?.[0] || "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Sneakers_Vans_com_transpar%C3%AAncia.png/800px-Sneakers_Vans_com_transpar%C3%AAncia.png",
      quantity: quantity,
      size: selectedSize
    });
  };

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  const shareProduct = (platform: string) => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`Check out this ${product?.name || "awesome product"} on HypeFly!`);
    
    let shareUrl = '';
    switch (platform) {
      case 'facebook': shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`; break;
      case 'twitter': shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`; break;
      case 'whatsapp': shareUrl = `https://wa.me/?text=${text}%20${url}`; break;
      case 'linkedin': shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`; break;
    }
    
    if (shareUrl) window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full flex flex-col pt-2 lg:pt-6 font-avenir">
      <h1 className="text-[26px] md:text-[32px] font-bold leading-tight mb-2 text-[#1a1a1a]">
        {product?.name || "Adidas Hyperboost Edge 'Red White'"}
      </h1>
      
      {product?.short_description && (
        <p className="text-[15px] md:text-[16px] text-gray-500 mb-6 font-normal leading-relaxed max-w-2xl text-center md:text-left">
          {product.short_description}
        </p>
      )}

      {/* Product Specs Integrated */}
      {specs && (
        <div className="flex flex-wrap gap-8 items-center mb-8 pb-8 border-b border-gray-100 justify-center md:justify-start">
          {specs.brand && (
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest leading-none">Brand</span>
              <span className="text-[13px] font-black text-[#1a1a1a] uppercase">{specs.brand}</span>
            </div>
          )}
          {specs.availability && (
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest leading-none">Availability</span>
              <div className="flex items-center gap-1.5 min-h-[16px]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00a86b] animate-pulse"></div>
                <span className="text-[13px] font-black text-[#00a86b] uppercase">{specs.availability}</span>
              </div>
            </div>
          )}
        </div>
      )}
      
      <div className="flex items-center gap-3 mb-6">
        <span className="font-bold text-[20px] md:text-[24px] text-[#00a86b]">
          {product ? `₹${parseFloat(product.price).toLocaleString()}` : "₹22,499"}
        </span>
        { (product?.original_price || !product) && (
          <span className="text-gray-400 line-through text-[13px] md:text-[14px]">
            {product ? `₹${parseFloat(product.original_price).toLocaleString()}` : "₹29,999"}
          </span>
        )}
        <div className="flex items-center gap-3">
          {(product?.is_sale || !product) && (
            <div className="animate-in fade-in zoom-in-95 duration-500 flex items-center group/tooltip relative">
              <div className="bg-red-500/10 backdrop-blur-md border border-red-500/20 text-red-600 p-2 rounded-lg shadow-sm flex items-center justify-center cursor-help transition-all hover:bg-red-500/20">
                <Tag size={16} fill="currentColor" />
              </div>
              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 pointer-events-none opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 bg-black/90 backdrop-blur-md text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-sm whitespace-nowrap z-50">
                Limited Time Offer
              </span>
            </div>
          )}
          {(product?.subcategory?.includes("featured") || product?.is_featured) && (
            <div className="animate-in fade-in zoom-in-95 duration-500 delay-150 flex items-center group/tooltip relative">
              <div className="bg-yellow-400/10 backdrop-blur-md border border-yellow-400/20 text-yellow-700 p-2 rounded-lg shadow-sm flex items-center justify-center cursor-help transition-all hover:bg-yellow-400/20">
                <Star size={16} fill="currentColor" />
              </div>
              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 pointer-events-none opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 bg-black/90 backdrop-blur-md text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-sm whitespace-nowrap z-50">
                Featured
              </span>
            </div>
          )}
        </div>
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
        <button 
          onClick={handleWishlist}
          className={`w-[44px] h-[44px] flex items-center justify-center border border-gray-300 rounded-sm transition-all duration-300 ${
            isFav ? 'bg-black text-white' : 'bg-white text-gray-400 hover:text-black hover:border-black'
          }`}
          aria-label={isFav ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <Heart size={20} fill={isFav ? "white" : "none"} strokeWidth={2} />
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
          <button 
            onClick={() => shareProduct('facebook')}
            className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center hover:bg-[#3b5998] transition-colors"
          >
            <Facebook size={12} fill="white" strokeWidth={0} />
          </button>
          <button 
            onClick={() => shareProduct('twitter')}
            className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center hover:bg-[#1da1f2] transition-colors"
          >
            <Twitter size={12} fill="white" strokeWidth={0} />
          </button>
          <button 
            onClick={() => shareProduct('whatsapp')}
            className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center hover:bg-[#25d366] transition-colors"
          >
            <MessageCircle size={12} fill="white" strokeWidth={0} />
          </button>
          <button 
            onClick={() => shareProduct('linkedin')}
            className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center hover:bg-[#0077b5] transition-colors"
          >
            <Linkedin size={12} fill="white" strokeWidth={0} />
          </button>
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
