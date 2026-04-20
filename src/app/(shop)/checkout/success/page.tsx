"use client";

import React, { Suspense, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { CheckCircle2, ShoppingBag, ArrowRight, Package, Truck, Share2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import confetti from 'canvas-confetti';

function SuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get('orderId');
  const { clearCart } = useCart();

  useEffect(() => {
    // Clear cart once on success
    clearCart();

    // Celebration!
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, [clearCart]);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 animate-in fade-in duration-1000">
      <div className="relative mb-10">
        <div className="absolute inset-0 bg-green-100 rounded-full blur-2xl animate-pulse" />
        <div className="relative w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl shadow-green-200/50">
          <CheckCircle2 size={48} className="text-green-500" strokeWidth={1.5} />
        </div>
      </div>

      <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 text-black italic">
        Order <span className="text-green-500">Confirmed!</span>
      </h1>
      
      <p className="text-gray-500 font-medium max-w-lg mb-12 text-lg">
        Thank you for your purchase! Your order <span className="text-black font-black">#{orderId || 'XXXX'}</span> was placed successfully and is now being processed.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-xl mb-12">
         <div className="p-8 bg-white rounded-3xl border border-gray-100 flex flex-col items-center text-center group hover:border-black transition-all">
            <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-black mb-4 group-hover:bg-black group-hover:text-white transition-all">
               <Package size={24} />
            </div>
            <h3 className="font-black uppercase tracking-tight text-sm mb-2">Order Tracking</h3>
            <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest leading-relaxed">
               Follow your package's journey from our hub to your door.
            </p>
         </div>

         <div className="p-8 bg-white rounded-3xl border border-gray-100 flex flex-col items-center text-center group hover:border-black transition-all">
            <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-black mb-4 group-hover:bg-black group-hover:text-white transition-all">
               <ShoppingBag size={24} />
            </div>
            <h3 className="font-black uppercase tracking-tight text-sm mb-2">Continue Shopping</h3>
            <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest leading-relaxed">
               Explore our latest collection of premium sneakers & apparel.
            </p>
         </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link 
          href={`/dashboard/orders/${orderId}`}
          className="px-12 py-5 bg-black text-white rounded-full font-black uppercase tracking-[0.2em] text-[12px] flex items-center justify-center gap-3 hover:translate-y-[-4px] transition-all shadow-2xl shadow-black/20"
        >
          View Order History
          <ArrowRight size={18} />
        </Link>
        <Link 
          href="/"
          className="px-12 py-5 bg-white border border-gray-100 text-black rounded-full font-black uppercase tracking-[0.2em] text-[12px] flex items-center justify-center gap-3 hover:bg-gray-50 transition-all"
        >
          Return to Shop
        </Link>
      </div>

      <div className="mt-20 flex items-center gap-6 text-gray-300">
         <Share2 size={20} className="hover:text-black cursor-pointer transition-colors" />
         <div className="w-px h-8 bg-gray-100" />
         <p className="text-[10px] font-black uppercase tracking-[0.2em]">Share your find on social</p>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={null}>
      <SuccessContent />
    </Suspense>
  );
}
