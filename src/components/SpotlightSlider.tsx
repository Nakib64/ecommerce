"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const spotlightItems = [
  {
    id: 1,
    title: "Nike Dunk Low Retro 'Panda' 2021",
    price: '₹14,499',
    originalPrice: '₹17,999',
    image: "/products/product1.png", 
    tags: ['SALE']
  },
  {
    id: 2,
    title: 'Adidas Superstar White Black',
    price: '₹8,999',
    originalPrice: '₹11,999',
    image: "/products/product2.png",
    tags: ['Instant Ship']
  },
  {
    id: 3,
    title: "New Balance 990v5 Grey",
    price: '₹18,499',
    originalPrice: '₹22,999',
    image: "/products/product3.png",
    tags: ['SALE', 'Instant Ship']
  },
  {
    id: 4,
    title: "Vans Old Skool Classic Black",
    price: '₹6,499',
    originalPrice: '₹8,999',
    image: "/products/product4.png",
    tags: []
  }
];

export default function SpotlightSlider() {
  const [currentIndex, setCurrentIndex] = useState(1); 

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % spotlightItems.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const getOffset = (index: number) => {
    const len = spotlightItems.length;
    let diff = index - currentIndex;
    
    if (diff > Math.floor(len / 2)) diff -= len;
    if (diff < -Math.floor(len / 2)) diff += len;
    
    return diff;
  };

  return (
    <section className="relative w-full bg-black py-16 md:py-24 overflow-hidden font-avenir">
      {/* Background Spotlights */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[120%] bg-white/20 blur-[120px] rounded-[100%] pointer-events-none transform -rotate-12 opacity-60"></div>
      <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[120%] bg-white/20 blur-[120px] rounded-[100%] pointer-events-none transform rotate-12 opacity-60"></div>

      {/* Header */}
      <div className="relative text-center text-white mb-10 md:mb-16 z-20 px-4">
        <h2 className="text-2xl md:text-3xl lg:text-[28px] font-bold tracking-widest uppercase mb-3">IN THE SPOTLIGHT</h2>
        <p className="text-[10px] md:text-xs tracking-[0.25em] text-gray-300 uppercase mb-5 font-semibold">CURATED DROPS • REFRESHED DAILY</p>
        <a href="#" className="inline-block text-[11px] md:text-xs text-gray-400 hover:text-white transition-colors">
          View All Trending <span className="ml-1">→</span>
        </a>
      </div>

      {/* 3D Carousel Container */}
      <div className="relative w-full max-w-[1400px] h-[180px] md:h-[220px] mx-auto flex justify-center items-center z-20">
        {spotlightItems.map((item, index) => {
          const offset = getOffset(index);
          const isCenter = offset === 0;
          
          return (
            <div 
              key={item.id}
              className="absolute transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] w-[320px] md:w-[480px] h-full"
              style={{
                // Scale outer items smaller to fit 5 cards inside view seamlessly
                transform: `translateX(${offset * 105}%) scale(${isCenter ? 1 : Math.abs(offset) === 1 ? 0.85 : 0.65})`,
                // Make completely outer cards faint
                opacity: Math.abs(offset) > 2 ? 0 : isCenter ? 1 : Math.abs(offset) === 1 ? 0.6 : 0.15,
                zIndex: isCenter ? 30 : 20 - Math.abs(offset),
                pointerEvents: isCenter ? 'auto' : 'none'
              }}
            >
              {/* Outer animated border envelope */}
              <div className={`w-full h-full rounded-xl relative overflow-hidden flex transition-all duration-500 ${isCenter ? 'p-[2.5px]' : 'p-0'}`}>
                
                {/* Spinning gradient layer */}
                {isCenter && (
                  <div 
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250%] h-[300%] animate-[spin_3s_linear_infinite] pointer-events-none z-0"
                    style={{
                      background: 'conic-gradient(from 0deg, transparent 70%, rgba(255,255,255,0.9) 100%)'
                    }}
                  />
                )}

                {/* Inner actual card */}
                <div 
                  className={`w-full h-full flex rounded-[10px] overflow-hidden shadow-2xl transition-colors duration-500 relative z-10 ${
                    isCenter ? 'bg-[#1a1a1a]' : 'bg-[#2a2a2a]'
                  }`}
                >
                  {/* Left Side: Image container */}
                  <div 
                    className={`w-[45%] h-full flex items-center justify-center p-4 transition-colors duration-500 relative ${
                      isCenter ? 'bg-white' : 'bg-[#d1d5db]'
                    }`}
                  >
                    <Image 
                      src={item.image} 
                      alt={item.title} 
                      fill 
                      unoptimized
                      // Unsplash imagery handles backgrounds well with multiply
                      className="object-contain p-6 mix-blend-multiply drop-shadow-xl"
                    />
                  </div>

                  {/* Right Side: Details container */}
                  <div className="w-[55%] h-full p-4 md:p-6 flex flex-col justify-between relative text-left">
                    {/* Badges */}
                    <div className="flex gap-2 mb-2 absolute top-4 left-4">
                      {item.tags.map(tag => (
                        <span 
                          key={tag} 
                          className={`text-[9px] md:text-[10px] font-bold px-2 py-0.5 rounded-sm text-white ${tag === 'SALE' ? 'bg-[#c32929]' : 'bg-[#333]'}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Title & Price */}
                    <div className={`mt-6 ${isCenter ? 'opacity-100' : 'opacity-80'}`}>
                      <h3 className="text-white text-[13px] md:text-[15px] font-semibold leading-snug mb-2 line-clamp-2 pr-2">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="text-[#34d399] font-bold text-[13px] md:text-[15px]">{item.price}</span>
                        <span className="text-gray-500 line-through text-[11px] md:text-[12px]">{item.originalPrice}</span>
                      </div>
                    </div>

                    {/* Shop Button */}
                  <Link 
                    href="/product"
                    className={`mt-4 flex w-fit px-6 md:px-8 py-2 md:py-2.5 rounded-sm text-[11px] md:text-[12px] font-bold transition-all duration-300 ${
                      isCenter 
                        ? 'bg-white text-black hover:bg-gray-200' 
                        : 'bg-gray-500/30 text-gray-300'
                    }`}
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress Dots */}
      <div className="relative flex justify-center items-center gap-2 md:gap-3 mt-12 md:mt-16 z-20">
        {spotlightItems.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
              index === currentIndex 
                ? 'bg-white w-8 h-[3px] rounded-full' 
                : 'bg-gray-600 w-3 h-[3px] rounded-full hover:bg-gray-400'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
