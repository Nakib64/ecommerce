import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface PromoBannerProps {
  image?: string;
}

export default function PromoBanner({ image = "/image_after_category.webp" }: PromoBannerProps) {
  return (
    <Link href="/collections/all" className="block w-full">
      <div className="w-full relative bg-gray-100 aspect-video sm:aspect-[2.1/1] md:aspect-2.5/1 xl:aspect-auto xl:h-[calc(100vh-125px)] overflow-hidden group cursor-pointer shadow-sm">
        
        <div className="absolute inset-0 transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
          <Image
            src={image}
            alt="Promotional Banner"
            fill
            className="object-cover object-center mix-blend-multiply"
          />
        </div>

      </div>
    </Link>
  );
}
