"use client";

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function BrandSlider({ items: initialItems }: { items?: { image: string, category?: string, name?: string, titleColor?: string, shadow?: string }[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [brandList, setBrandList] = useState<any[]>(initialItems || []);

  // Drag scrolling refs
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const [isDragScrolling, setIsDragScrolling] = useState(false);

  useEffect(() => {
    if (initialItems) {
      setBrandList(initialItems);
    }
  }, [initialItems]);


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
    e.preventDefault(); 
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5; 
    
    if (Math.abs(walk) > 5) {
      setIsDragScrolling(true);
    }

    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  if (brandList.length === 0) return null;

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
          {brandList.map((brand, i) => {
            if (!brand.image) return null;
            return (
              <Link
                href={brand.category ? `/collections/${brand.category}` : `/collections/${(brand.name || '').toLowerCase().replace(/\s+/g, '-')}`}
                key={i}
                onClick={(e) => {
                  if (isDragScrolling) e.preventDefault();
                }}
                onDragStart={(e) => e.preventDefault()}
                className="relative w-full aspect-4/3 sm:aspect-video md:aspect-[1.8/1] overflow-hidden group/brand focus:outline-none snap-center"
              >
                <Image
                  src={brand.image}
                  alt={brand.name || brand.category || `Banner slider ${i}`}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/brand:scale-[1.03]"
                  draggable={false}
                />

                <div className="absolute inset-0 bg-black/5 group-hover/brand:bg-black/10 transition-colors duration-500"></div>

                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 md:gap-3.5 z-10 pointer-events-none">
                  {brand.name && (
                    <h3 className={`text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-black tracking-widest ${brand.titleColor || 'text-white'} ${brand.shadow || ''} uppercase text-center`}>
                      {brand.name}
                    </h3>
                  )}
                  <div className="bg-white text-black text-[10px] md:text-[11px] font-bold px-6 py-2.5 rounded-sm uppercase tracking-[0.2em] group-hover/brand:bg-black group-hover/brand:text-white transition-all shadow-md">
                    Shop Now
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
