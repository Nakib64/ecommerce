"use client";

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const brands = [
  {
    id: 1,
    title: 'NIKE',
    titleColor: 'text-white',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80',
    shadow: 'drop-shadow-md'
  },
  {
    id: 2,
    title: 'ADIDAS',
    titleColor: 'text-black',
    image: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?w=1200&q=80',
    shadow: 'drop-shadow-none'
  },
  {
    id: 3,
    title: 'NEW BALANCE',
    titleColor: 'text-white',
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=1200&q=80',
    shadow: 'drop-shadow-md'
  },
  {
    id: 4,
    title: 'HYPEFLY',
    titleColor: 'text-white',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80',
    shadow: 'drop-shadow-md'
  },
];

export default function BrandSlider() {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Drag scrolling refs
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const [isDragScrolling, setIsDragScrolling] = useState(false);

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
    <section className="w-full pb-[60px]">
      <div className="w-full px-4 md:px-8 xl:px-[4vw]">

        {/* Scrollable Track */}
        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeaveOrUp}
          onMouseUp={handleMouseLeaveOrUp}
          onMouseMove={handleMouseMove}
          className="grid grid-flow-col auto-cols-[calc((100%-1rem)/1.15)] md:auto-cols-[calc((100%-2rem)/1.8)] lg:auto-cols-[calc((100%-3rem)/2.15)] gap-4 md:gap-8 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-6 scroll-smooth w-full cursor-grab"
        >
          {brands.map((brand, i) => (
            <Link
              href="/collections/all"
              key={i}
              onClick={(e) => {
                if (isDragScrolling) e.preventDefault();
              }}
              onDragStart={(e) => e.preventDefault()}
              className="relative w-full aspect-4/3 sm:aspect-video md:aspect-[1.8/1] overflow-hidden group/brand focus:outline-none snap-center"
            >
              <Image
                src={brand.image}
                alt={brand.title}
                fill
                unoptimized
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/brand:scale-[1.03]"
                draggable={false}
              />

              {/* Optional slight dark gradient for contrast */}
              <div className="absolute inset-0 bg-black/5 group-hover/brand:bg-black/10 transition-colors duration-500"></div>

              {/* Foreground Text & Button */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 md:gap-3.5 z-10 pointer-events-none">
                <h3 className={`text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-black tracking-widest ${brand.titleColor} ${brand.shadow} uppercase`}>
                  {brand.title}
                </h3>
                <div className="bg-white text-black text-[10px] md:text-[11px] font-bold px-6 py-2.5 rounded-sm uppercase tracking-[0.2em] group-hover/brand:bg-black group-hover/brand:text-white transition-all shadow-md">
                  Shop Now
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
