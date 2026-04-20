"use client";

import React, { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Tag } from 'lucide-react';


interface SpotlightSliderProps {
  title: string;
  subtitle: string;
  items?: any[];
}

const SpotlightItem = React.memo(({ item, index, currentIndex, total }: { item: any, index: number, currentIndex: number, total: number }) => {
  const getOffset = (idx: number, current: number, len: number) => {
    if (len === 0) return 0;
    let diff = idx - current;
    if (diff > Math.floor(len / 2)) diff -= len;
    if (diff < -Math.floor(len / 2)) diff += len;
    return diff;
  };

  const offset = getOffset(index, currentIndex, total);
  const isCenter = offset === 0;

  if (!item.image) return null;

  return (
    <div
      className="absolute transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] w-[320px] md:w-[480px] h-full"
      style={{
        transform: `translateX(${offset * 105}%) scale(${isCenter ? 1 : Math.abs(offset) === 1 ? 0.85 : 0.65})`,
        opacity: Math.abs(offset) > 2 ? 0 : isCenter ? 1 : Math.abs(offset) === 1 ? 0.6 : 0.15,
        zIndex: isCenter ? 30 : 20 - Math.abs(offset),
        pointerEvents: isCenter ? 'auto' : 'none'
      }}
    >
      <div className={`w-full h-full rounded-xl relative overflow-hidden flex transition-all duration-500 ${isCenter ? 'p-[2.5px]' : 'p-0'}`}>
        {isCenter && (
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250%] h-[300%] animate-[spin_3s_linear_infinite] pointer-events-none z-0"
            style={{
              background: 'conic-gradient(from 0deg, transparent 70%, rgba(255,255,255,0.9) 100%)'
            }}
          />
        )}

        <div className={`w-full h-full flex rounded-[10px] overflow-hidden shadow-2xl transition-colors duration-500 relative z-10 ${isCenter ? 'bg-[#1a1a1a]' : 'bg-[#2a2a2a]'}`}>
          <div className={`w-[45%] h-full flex items-center justify-center p-4 transition-colors duration-500 relative ${isCenter ? 'bg-white' : 'bg-[#d1d5db]'}`}>
            {/* Icon Badges - Modern Glassmorphism */}
            <div className="absolute top-3 left-3 z-10 flex flex-col gap-2 pointer-events-none">
              {/* Featured Badge */}
              {item?.subcategory?.includes("featured") && (
                <div className="animate-in fade-in slide-in-from-left-2 duration-700 delay-100 flex items-center group/tooltip relative pointer-events-auto">
                  <div className="bg-white/40 backdrop-blur-md border border-white/40 text-black p-1.5 rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 hover:bg-white/60">
                    <Star size={12} fill="black" strokeWidth={0} />
                  </div>
                  <span className="ml-2 opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover/tooltip:translate-x-0 bg-black/80 backdrop-blur-md text-white text-[9px] font-bold tracking-widest uppercase px-2 py-1 rounded-sm whitespace-nowrap">
                    Featured
                  </span>
                </div>
              )}
              
              {/* Sale Badge */}
              {item?.tags?.includes('SALE') && (
                <div className="animate-in fade-in slide-in-from-left-2 duration-700 delay-300 flex items-center group/tooltip relative pointer-events-auto">
                  <div className="bg-red-500/80 backdrop-blur-md border border-red-400/40 text-white p-1.5 rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 hover:bg-red-600/90">
                    <Tag size={12} fill="white" strokeWidth={0} />
                  </div>
                  <span className="ml-2 opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover/tooltip:translate-x-0 bg-black/80 backdrop-blur-md text-white text-[9px] font-bold tracking-widest uppercase px-2 py-1 rounded-sm whitespace-nowrap">
                    On Sale
                  </span>
                </div>
              )}
            </div>
            <Image src={item.image} alt={item.title} fill className="object-contain p-6 mix-blend-multiply drop-shadow-xl" />
          </div>
          <div className="w-[55%] h-full p-4 md:p-6 flex flex-col justify-between relative text-left">
            <div className="flex gap-2 mb-2 absolute top-4 left-4">
              {item.tags?.filter((tag: string) => tag !== 'SALE')?.map((tag: string) => (
                <span key={tag} className="text-[9px] md:text-[10px] font-bold px-2 py-0.5 rounded-sm text-white bg-[#333]">{tag}</span>
              ))}
            </div>
            <div className={`mt-6 ${isCenter ? 'opacity-100' : 'opacity-80'}`}>
              <h3 className="text-white text-[13px] md:text-[15px] font-semibold leading-snug mb-2 line-clamp-2 pr-2">{item.title}</h3>
              <div className="flex items-center gap-2">
                <span className="text-[#00a86b] font-bold text-[13px] md:text-[15px]">{item.price}</span>
                <span className="text-gray-500 line-through text-[11px] md:text-[12px]">{item.originalPrice}</span>
              </div>
            </div>
            <Link href={`/${item.categoryName || 'sneakers'}/${item.slug || item.id}`} className={`mt-4 flex w-fit px-6 md:px-8 py-2 md:py-2.5 rounded-sm text-[11px] md:text-[12px] font-bold transition-all duration-300 ${isCenter ? 'bg-white text-black hover:bg-gray-200' : 'bg-gray-500/30 text-gray-300'}`}>
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
});

SpotlightItem.displayName = 'SpotlightItem';

function SpotlightSliderComponent({ title, subtitle, items: initialItems = [] }: SpotlightSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const items = initialItems || [];

  useEffect(() => {
    if (items.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [items.length]);

  const handleDotClick = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  const renderedItems = useMemo(() => items.map((item, index) => (
    <SpotlightItem
      key={item.id || index}
      item={item}
      index={index}
      currentIndex={currentIndex}
      total={items.length}
    />
  )), [items, currentIndex]);

  const renderedDots = useMemo(() => items.map((_, index) => (
    <button
      key={index}
      onClick={() => handleDotClick(index)}
      className={`transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${index === currentIndex ? 'bg-white w-8 h-[3px] rounded-full' : 'bg-gray-600 w-3 h-[3px] rounded-full hover:bg-gray-400'}`}
      aria-label={`Go to slide ${index + 1}`}
    />
  )), [items.length, currentIndex, handleDotClick]);

  if (items.length === 0) return null;

  return (
    <section className="relative w-full bg-black py-16 md:py-24 overflow-hidden font-avenir">
      {/* Background Spotlights */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[120%] bg-white/20 blur-[120px] rounded-[100%] pointer-events-none transform -rotate-12 opacity-60"></div>
      <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[120%] bg-white/20 blur-[120px] rounded-[100%] pointer-events-none transform rotate-12 opacity-60"></div>

      {/* Header */}
      <div className="relative text-center text-white mb-10 md:mb-16 z-20 px-4">
        <h2 className="text-2xl md:text-3xl lg:text-[28px] font-bold tracking-widest uppercase mb-3">{title || "IN THE SPOTLIGHT"}</h2>
        <p className="text-[10px] md:text-xs tracking-[0.25em] text-gray-300 uppercase mb-5 font-semibold">{subtitle || "CURATED DROPS • REFRESHED DAILY"}</p>
        <Link href="/collections/all" className="inline-block text-[11px] md:text-xs text-gray-400 hover:text-white transition-colors">
          View All Trending <span className="ml-1">→</span>
        </Link>
      </div>

      {/* 3D Carousel Container */}
      <div className="relative w-full max-w-[1400px] h-[180px] md:h-[220px] mx-auto flex justify-center items-center z-20">
        {renderedItems}
      </div>

      <div className="relative flex justify-center items-center gap-2 md:gap-3 mt-12 md:mt-16 z-20">
        {renderedDots}
      </div>
    </section>
  );
}

const SpotlightSlider = React.memo(SpotlightSliderComponent);
export default SpotlightSlider;
