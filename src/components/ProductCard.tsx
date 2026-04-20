"use client";

import React, { useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Star, Tag } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { useGlobalSettings } from '@/hooks/useGlobalSettings';

interface ProductCardProps {
  id?: string | number;
  slug?: string;
  title: string;
  originalPrice?: string;
  price: string;
  isSale?: boolean;
  categoryName?: string;
  image?: string;
  subcategory?: string[];
}

const ProductCard = React.memo(({
  id,
  title,
  slug,
  originalPrice,
  price,
  isSale,
  categoryName = "sneakers",
  image,
  subcategory = []
}: ProductCardProps) => {
  const { data: globalData } = useGlobalSettings();
  const ui = globalData?.ui;
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  // Fallback for empty or missing image
  const displayImage = image && image.trim() !== "" 
    ? image 
    : "https://freepngimg.com/thumb/shoes/27428-5-nike-shoes-transparent-background.png";

  const isFav = React.useMemo(() => (id ? isInWishlist(id) : false), [id, isInWishlist]);

  const handleWishlist = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFav && id) {
      removeFromWishlist(id);
    } else if (id) {
      addToWishlist({
        id,
        slug: slug || "",
        title,
        price,
        image: displayImage
      });
    }
  }, [isFav, id, slug, title, price, image, addToWishlist, removeFromWishlist]);

  if (!ui) return (
    <div className="w-full aspect-4/3 bg-gray-50 animate-pulse rounded-md" />
  );

  return (
    <Link href={slug ? `/${categoryName}/${slug}` : "#"} className="group flex flex-col w-full cursor-pointer transition-all duration-300 relative">

      {/* Wishlist Heart Button */}
      <button
        type="button"
        onClick={handleWishlist}
        className={`absolute top-2 right-2 z-20 p-2 rounded-full transition-all duration-300 active:scale-90 ${isFav ? 'bg-black text-white' : 'bg-white/80 text-gray-400 hover:text-black hover:bg-white'
          } shadow-sm group/heart`}
      >
        <Heart size={16} fill={isFav ? "white" : "none"} strokeWidth={2.5} className={`transition-transform duration-300 ${isFav ? 'scale-110' : 'group-hover/heart:scale-110'}`} />
      </button>

      <div className="relative w-full aspect-4/3 flex items-center justify-center mb-[18px] overflow-hidden bg-gray-50/30 rounded-md">
        {/* Icon Badges - Modern Glassmorphism */}
        <div className="absolute top-2 left-2 z-10 flex flex-col gap-1.5 pointer-events-none">
          {/* Featured Badge */}
          {subcategory?.includes("featured") && (
            <div className="animate-in fade-in slide-in-from-left-2 duration-700 delay-100 flex items-center group/tooltip relative pointer-events-auto">
              <div className="bg-white/40 backdrop-blur-md border border-white/40 text-black p-1.5 rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.1)] flex items-center justify-center transition-all hover:scale-110 hover:bg-white/60">
                <Star size={12} fill="black" strokeWidth={0} />
              </div>
              <span className="ml-2 opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover/tooltip:translate-x-0 bg-black/80 backdrop-blur-md text-white text-[9px] font-bold tracking-[0.1em] uppercase px-2 py-1 rounded-sm whitespace-nowrap">
                Featured Drop
              </span>
            </div>
          )}
          
          {/* Sale Badge */}
          {isSale && (
            <div className="animate-in fade-in slide-in-from-left-2 duration-700 delay-300 flex items-center group/tooltip relative pointer-events-auto">
              <div className="bg-red-500/80 backdrop-blur-md border border-red-400/40 text-white p-1.5 rounded-full shadow-[0_4px_12px_rgba(181,31,41,0.2)] flex items-center justify-center transition-all hover:scale-110 hover:bg-red-600/90">
                <Tag size={12} fill="white" strokeWidth={0} />
              </div>
              <span className="ml-2 opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover/tooltip:translate-x-0 bg-black/80 backdrop-blur-md text-white text-[9px] font-bold tracking-[0.1em] uppercase px-2 py-1 rounded-sm whitespace-nowrap">
                Special Offer
              </span>
            </div>
          )}
        </div>

        {/* Transparent Shoe Image Container */}
        <div className="relative w-[70%] h-[70%] mix-blend-multiply drop-shadow-md">
          <Image
            src={displayImage}
            alt={title}
            fill
            className="object-contain transition-transform duration-500 ease-out group-hover:scale-110"
          />
        </div>
      </div>

      <div className="flex flex-col text-center px-2 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        <h3 className="text-[14px] font-normal leading-snug text-[#333] mb-1.5 transition-colors group-hover:text-black">{title}</h3>
        <div className="flex items-center justify-center gap-1.5 text-[14px]">
          <span className="font-semibold text-[#00a86b]">{price}</span>
          {originalPrice && (
            <span className="text-[#B51F29] line-through text-[13px] font-bold decoration-1">{originalPrice}</span>
          )}
        </div>
      </div>
    </Link>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
