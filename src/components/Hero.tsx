"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface HeroProps {
  banners: any[];
}

function HeroComponent({ banners }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();

  useEffect(() => {
    if (!banners || banners.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000); 
    return () => clearInterval(timer);
  }, [banners]);

  const handleDotClick = React.useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  const handleSlideClick = (category: string) => {
    if (category) {
      router.push(`/collections/${category}`);
    }
  };

  const renderedSlides = React.useMemo(() => banners.map((slide, index) => {
    if (!slide.image) return null;
    return (
      <div 
        key={index}
        onClick={() => handleSlideClick(slide.category)}
        className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
      >
        <Image
          src={slide.image}
          alt={`Hero Slide ${index + 1}`}
          fill
          priority={index === 0}
          className="object-cover object-center mix-blend-multiply" 
        />
      </div>
    );
  }), [banners, currentSlide, router]);

  const renderedDots = React.useMemo(() => banners.map((_, index) => (
    <button
      key={index}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        handleDotClick(index);
      }}
      className={`rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-auto ${
        index === currentSlide ? 'bg-black w-[30px] h-[6px]' : 'bg-black/30 hover:bg-black/50 w-[8px] h-[8px]'
      }`}
      aria-label={`Go to slide ${index + 1}`}
    />
  )), [banners.length, currentSlide, handleDotClick]);

  if (!banners || banners.length === 0) return null;

  return (
    <div className="w-full relative bg-gray-100 aspect-video sm:aspect-[2.1/1] md:aspect-2.5/1 xl:aspect-auto xl:h-[calc(100vh-125px)] overflow-hidden group cursor-pointer shadow-sm">
      {renderedSlides}
      <div className="absolute bottom-4 md:bottom-6 left-0 right-0 flex justify-center items-center gap-2.5 z-20 pointer-events-none">
        {renderedDots}
      </div>
    </div>
  );
}

const Hero = React.memo(HeroComponent);
export default Hero;
