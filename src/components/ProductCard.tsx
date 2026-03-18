import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface ProductCardProps {
  title: string;
  originalPrice?: string;
  price: string;
  isSale?: boolean;
  isInstantShip?: boolean;
}

export default function ProductCard({ title, originalPrice, price, isSale, isInstantShip, image = "https://freepngimg.com/thumb/shoes/27428-5-nike-shoes-transparent-background.png" }: ProductCardProps & { image?: string }) {
  return (
    <Link href="/product" className="group flex flex-col w-full cursor-pointer transition-all duration-300">
      <div className="relative w-full aspect-4/3 flex items-center justify-center mb-[18px] overflow-hidden">
        {/* Badges */}
        {isInstantShip && (
          <div className="absolute top-0 left-0 z-10 bg-black text-white text-[11px] font-medium px-[8px] py-[3px] rounded-[4px]">
            Instant Ship
          </div>
        )}
        {isSale && (
          <div className="absolute top-0 right-0 z-10 bg-[#B51F29] text-white text-[11px] font-medium px-[8px] py-[3px] rounded-[4px]">
            SALE
          </div>
        )}

        {/* Transparent Shoe Image Container */}
        <div className="relative w-[70%] h-[70%]  mix-blend-multiply drop-shadow-md">
          <Image
            src={image}
            alt={title}
            fill
            unoptimized={false}
            className="object-contain  transition-transform duration-500 ease-out group-hover:scale-90"
          />
        </div>
      </div>

      <div className="flex flex-col text-center px-2 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        <h3 className="text-[14px] font-normal leading-snug text-[#333] mb-1.5 transition-colors group-hover:text-black">{title}</h3>
        <div className="flex items-center justify-center gap-1.5 text-[14px]">
          <span className="font-normal text-[#333]">from <span className="font-semibold text-black">{price}</span></span>
          {originalPrice && (
            <span className="text-[#B51F29] line-through text-[13px] font-bold decoration-1">{originalPrice}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
