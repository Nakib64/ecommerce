"use client";

import React from 'react';
import { Heart, ShoppingBag, Trash2, Loader2 } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Image from 'next/image';
import Link from 'next/link';
import { getWishlist, toggleWishlist } from '@/lib/api';
import { UI_STRINGS } from '@/constants/ui';
import { toast } from 'sonner';

export default function WishlistPage() {
  const queryClient = useQueryClient();
  const { data: wishlist, isLoading } = useQuery({ 
    queryKey: ['wishlist'], 
    queryFn: getWishlist 
  });

  const { mutate: remove } = useMutation({
    mutationFn: toggleWishlist,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
      toast.success("Removed from wishlist");
    },
    onError: () => {
      toast.error("Failed to remove item");
    }
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-4">
        <Loader2 className="animate-spin text-black" size={40} />
        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest animate-pulse">Loading Grails...</p>
      </div>
    );
  }

  const data = UI_STRINGS.dashboard;

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-2 text-black">
          {data.wishlistPage.title}
        </h1>
        <p className="text-gray-500 font-medium md:text-lg">{data.wishlistPage.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {wishlist && wishlist.length > 0 ? wishlist.map((item: any) => (
          <div key={item.product.id} className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group relative">
            <button 
              onClick={() => remove(item.product.id)}
              className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-500 transition-colors shadow-sm"
            >
               <Trash2 size={18} />
            </button>
            
            <div className="aspect-square relative bg-gray-50 flex items-center justify-center p-8 overflow-hidden">
               {item.product.images?.[0] ? (
                 <Image 
                    src={item.product.images[0]} 
                    alt={item.product.name} 
                    fill 
                    className="object-contain p-6 mix-blend-multiply transition-transform group-hover:scale-110 duration-700" 
                 />
               ) : (
                 <Heart size={48} className="text-gray-200" />
               )}
               {item.product.stock_quantity <= 0 && (
                  <div className="absolute inset-0 bg-white/60 flex items-center justify-center backdrop-blur-[2px]">
                     <span className="bg-black text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">{data.wishlistPage.outOfStock}</span>
                  </div>
               )}
            </div>

            <div className="p-8">
               <h3 className="text-lg font-black uppercase tracking-tight text-black mb-2 line-clamp-1">{item.product.name}</h3>
               <p className="text-xl font-black text-[#B51F29] mb-6">₹{parseFloat(item.product.price).toLocaleString()}</p>
               
               <div className="flex gap-4">
                  <button 
                    disabled={item.product.stock_quantity <= 0}
                    className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-full font-bold uppercase tracking-widest text-[11px] transition-all ${
                      item.product.stock_quantity > 0 
                        ? 'bg-black text-white hover:bg-gray-800' 
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                     <ShoppingBag size={16} /> {data.wishlistPage.addToCart}
                  </button>
                  <Link 
                    href={`/sneakers/${item.product.slug}`}
                    className="p-3.5 border border-gray-100 rounded-full text-gray-400 hover:text-black hover:bg-gray-50 transition-all"
                  >
                     <TargetIcon size={18} />
                  </Link>
               </div>
            </div>
          </div>
        )) : (
          <div className="col-span-full text-center py-40 bg-white rounded-3xl border border-gray-100 shadow-sm">
             <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart size={32} className="text-gray-300" />
             </div>
             <h2 className="text-2xl font-black uppercase tracking-tight mb-4">{data.wishlistPage.emptyTitle}</h2>
             <p className="text-gray-500 font-medium mb-10">{data.wishlistPage.emptySubtitle}</p>
             <Link href="/collections/all" className="bg-black text-white px-10 py-4 rounded-full font-black uppercase tracking-widest text-[12px] hover:shadow-2xl transition-all">
                {data.wishlistPage.exploreButton}
             </Link>
          </div>
        )}
      </div>
    </div>
  );
}

const TargetIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);
