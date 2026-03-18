"use client";

import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Link2 } from 'lucide-react';
import Link from 'next/link';


const categories = [
  { name: 'Air Jordan 1 Low', image: "/products/product1.png" },
  { name: 'Air Jordan 1 Mid', image: "/products/product2.png" },
  { name: 'Air Jordan 1 High', image: "/products/product3.png" },
  { name: 'Air Force 1', image: "/products/product4.png" },
  { name: 'Dunk Low', image: "/products/product1.png" },
  { name: 'Dunk High', image: "/products/product2.png" },
  { name: 'Yeezy 350', image: "/products/product3.png" },
  { name: 'Yeezy Slide', image: "/products/product4.png" },
  { name: 'New Balance 550', image: "/products/product1.png" },
];

export default function CategorySlider() {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Drag scrolling refs
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const [isDragScrolling, setIsDragScrolling] = useState(false);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current && scrollRef.current.children.length > 0) {
      const firstChild = scrollRef.current.children[0] as HTMLElement;
      const gap = window.innerWidth >= 768 ? 32 : 24;
      const scrollAmount = firstChild.offsetWidth + gap;
      
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    isDown.current = true;
    setIsDragScrolling(false);
    if (!scrollRef.current) return;
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
    
    scrollRef.current.classList.add('cursor-grabbing');
    scrollRef.current.classList.remove('scroll-smooth', 'snap-x', 'snap-mandatory');
  };

  const handleMouseLeaveOrUp = () => {
    isDown.current = false;
    setTimeout(() => setIsDragScrolling(false), 50);
    if (!scrollRef.current) return;
    
    scrollRef.current.classList.remove('cursor-grabbing');
    scrollRef.current.classList.add('scroll-smooth', 'snap-x', 'snap-mandatory');
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown.current || !scrollRef.current) return;
    e.preventDefault(); // Prevents highlight selection
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5; // 1.5x scroll multiplier
    
    if (Math.abs(walk) > 5) {
      setIsDragScrolling(true);
    }
    
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  return (
    <section className="w-full bg-[#f8f9fa] pt-14 pb-8">
      <div className="w-full mx-auto px-4 md:px-8 xl:px-[4vw]">
        
        {/* Title with flanking lines */}
        <div className="flex items-center justify-center mb-10 overflow-hidden w-full">
          <div className="h-px bg-gray-300 w-full"></div>
          <h2 className="text-[20px] md:text-[22px] font-semibold tracking-wide uppercase px-5 md:px-8 whitespace-nowrap text-[#333] font-avenir">
            SHOP BY CATEGORY
          </h2>
          <div className="h-px bg-gray-300 w-full"></div>
        </div>

        {/* Slider Container */}
        <div className="relative group w-full">
          
          {/* Left Arrow Array */}
          <button 
            onClick={() => scroll('left')}
            className="absolute left-[-10px] md:left-[-20px] top-[40%] -translate-y-1/2 w-[38px] h-[38px] md:w-[42px] md:h-[42px] bg-white rounded-full shadow-[0_2px_15px_rgba(0,0,0,0.08)] flex items-center justify-center z-10 text-gray-500 hover:text-black hover:scale-105 hover:shadow-[0_4px_20px_rgba(0,0,0,0.12)] transition-all border border-gray-50"
            aria-label="Scroll left"
          >
            <ChevronLeft size={22} strokeWidth={1.5} className="mr-[2px]" />
          </button>

          {/* Scrollable Track */}
          <div 
            ref={scrollRef} 
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeaveOrUp}
            onMouseUp={handleMouseLeaveOrUp}
            onMouseMove={handleMouseMove}
            className="grid grid-flow-col auto-cols-[calc((100%-1.5rem)/2)] md:auto-cols-[calc((100%-4rem)/3)] lg:auto-cols-[calc((100%-8rem)/5)] gap-6 md:gap-8 overflow-x-auto snap-x snap-mandatory hide-scrollbar py-6 scroll-smooth w-full px-1 cursor-grab"
          >
            {categories.map((cat, i) => (
              <Link 
                href="/collections/all" 
                key={i} 
                onClick={(e) => {
                  if (isDragScrolling) e.preventDefault();
                }}
                onDragStart={(e) => e.preventDefault()}
                className="flex flex-col items-center justify-start gap-5 w-full snap-start group/card focus:outline-none"
              >
                {/* Circular White Pad */}
                <div className="w-[140px] h-[140px] md:w-[165px] md:h-[165px] rounded-full bg-white group-hover/card:bg-[#b5b5b5] shadow-[0_4px_20px_rgba(0,0,0,0.04)] group-hover/card:shadow-none flex items-center justify-center transition-all duration-300 border border-gray-50/50 group-hover/card:border-transparent relative overflow-hidden p-6 z-0 mx-auto">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-auto object-contain transition-transform duration-500 ease-out group-hover/card:scale-95 z-10 drop-shadow-md group-hover/card:drop-shadow-none cursor-pointer" 
                    loading="lazy"
                    draggable={false}
                  />
                  {/* Hover Link Icon */}
                  <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                    <Link2 size={36} strokeWidth={3} className="text-white" />
                  </div>
                </div>
                
                {/* Category Text */}
                <span className="text-[13px] md:text-[14px] font-medium text-[#444] group-hover/card:text-black transition-colors duration-300 font-avenir text-center tracking-tight px-2 pointer-events-none">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>

          {/* Right Arrow Array */}
          <button 
            onClick={() => scroll('right')}
            className="absolute right-[-10px] md:right-[-20px] top-[40%] -translate-y-1/2 w-[38px] h-[38px] md:w-[42px] md:h-[42px] bg-white rounded-full shadow-[0_2px_15px_rgba(0,0,0,0.08)] flex items-center justify-center z-10 text-gray-500 hover:text-black hover:scale-105 hover:shadow-[0_4px_20px_rgba(0,0,0,0.12)] transition-all border border-gray-50"
            aria-label="Scroll right"
          >
            <ChevronRight size={22} strokeWidth={1.5} className="ml-[2px]" />
          </button>
        </div>
      </div>
    </section>
  );
}
