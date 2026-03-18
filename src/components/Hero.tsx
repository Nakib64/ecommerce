"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const slides = [
  { id: 1, image: '/hero/hero_slide_1.webp' },
  { id: 2, image: '/hero/hero_slide_2.webp' },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-playing logic
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full relative bg-gray-100 aspect-video sm:aspect-[2.1/1] md:aspect-[2.5/1] xl:aspect-auto xl:h-[calc(100vh-125px)] overflow-hidden group cursor-pointer shadow-sm">
      
      {/* Slides mapping */}
      {slides.map((slide, index) => (
        <div 
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          <Image
            src={slide.image}
            alt={`Hero Slide ${slide.id}`}
            fill
            priority={index === 0}
            className="object-cover object-center mix-blend-multiply" // Added mix-blend in case the webp has flat backgrounds
          />
        </div>
      ))}

      {/* Slider Progress Dots */}
      <div className="absolute bottom-4 md:bottom-6 left-0 right-0 flex justify-center items-center gap-2.5 z-20 pointer-events-none">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setCurrentSlide(index);
            }}
            className={`rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-auto ${
              index === currentSlide ? 'bg-black w-[30px] h-[6px]' : 'bg-black/30 hover:bg-black/50 w-[8px] h-[8px]'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
