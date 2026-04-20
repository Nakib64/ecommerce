"use client";

import React, { useState } from 'react';

const mockImages = [
  "/products/product1.png",
  "/products/product2.png",
  "/products/product3.png",
  "/products/product4.png"
];

export default function ProductGallery({ images }: { images?: string[] }) {
  const displayImages = images?.length ? images : mockImages;
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    setStartX('touches' in e ? e.touches[0].clientX : e.clientX);
  };

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    const currentX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const diff = currentX - startX;

    // Create a rubber-band resistance effect if dragging past extremes
    if ((activeIndex === 0 && diff > 0) || (activeIndex === displayImages.length - 1 && diff < 0)) {
      setDragOffset(diff * 0.2);
    } else {
      setDragOffset(diff);
    }
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const swipeThreshold = 50; // pixels to trigger slide snap

    if (dragOffset < -swipeThreshold && activeIndex < displayImages.length - 1) {
      setActiveIndex(prev => prev + 1);
    } else if (dragOffset > swipeThreshold && activeIndex > 0) {
      setActiveIndex(prev => prev - 1);
    }

    // Always snap back
    setDragOffset(0);
  };

  return (
    <div className="w-full flex flex-col items-center select-none pt-2">

      {/* Main Drag-Enabled Container */}
      <div
        className="w-full relative aspect-4/3 md:aspect-16/10 lg:aspect-4/3 flex items-center justify-center mb-6 overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing bg-[#f8f9fa] rounded-sm"
        onMouseDown={handleDragStart}
        onMouseMove={handleDragMove}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchStart={handleDragStart}
        onTouchMove={handleDragMove}
        onTouchEnd={handleDragEnd}
      >

        {/* Dynamic Transformed Sliding Track */}
        <div
          className={`w-full h-full flex ${isDragging ? '' : 'transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]'}`}
          style={{ transform: `translateX(calc(-${activeIndex * 100}% + ${dragOffset}px))` }}
        >
          {displayImages.map((src, idx) => (
            <div key={idx} className="w-full h-full shrink-0 flex items-center justify-center p-8 md:p-12 lg:p-16">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`Product view ${idx + 1}`}
                className="w-full h-full object-contain pointer-events-none drop-shadow-2xl"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Carousel Dots */}
      <div className="flex gap-2.5 mt-2">
        {displayImages.map((_, idx) => (
          <button
            key={idx}
            onClick={() => { setActiveIndex(idx); setDragOffset(0); }}
            className={`h-[2px] transition-colors hover:bg-gray-500 rounded-full cursor-pointer ${activeIndex === idx
                ? 'w-6 md:w-8 bg-black'
                : 'w-6 md:w-8 bg-gray-300'
              }`}
          />
        ))}
      </div>

    </div>
  );
}
