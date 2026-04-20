"use client";

import React, { Suspense } from 'react';
import { Package, Truck, Search, ExternalLink, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { getUserOrders } from '@/lib/api';
import { useQuery } from '@tanstack/react-query';
import Loading from '@/components/Loading';

import Link from 'next/link';

function OrdersPageContent() {
  const { data: orders, isLoading } = useQuery({
    queryKey: ['user-orders'],
    queryFn: () => getUserOrders(),
  });

  if (isLoading) return <Loading minHeight="60vh" hasText />;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-2 text-black">
            Order <span className="text-gray-400">History</span>
          </h1>
          <p className="text-gray-500 font-medium">Track your recent purchases and status updates.</p>
        </div>
        
        <div className="relative group max-w-sm w-full">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-black transition-colors" size={18} />
           <input 
              type="text" 
              placeholder="Search by Order ID..." 
              className="w-full pl-12 pr-6 py-3.5 bg-white border border-gray-100 rounded-2xl outline-none focus:border-black transition-all shadow-sm font-medium text-sm"
           />
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {orders && orders.length > 0 ? orders.map((order: any) => (
          <Link 
            key={order.id} 
            href={`/dashboard/orders/${order.id}`}
            className="bg-white rounded-3xl border border-gray-100 p-8 flex flex-col xl:flex-row xl:items-center justify-between gap-10 hover:shadow-xl transition-all duration-500 group"
          >
            <div className="flex items-center gap-8">
               <div className="relative w-24 h-24 bg-gray-50 rounded-2xl overflow-hidden shrink-0 border border-gray-50">
                  {order.items?.[0]?.product?.images?.[0] ? (
                    <Image 
                      src={order.items[0].product.images[0]} 
                      alt="Product" 
                      fill 
                      className="object-contain p-2 mix-blend-multiply transition-transform group-hover:scale-110 duration-700" 
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                      <Package size={32} />
                    </div>
                  )}
               </div>
               <div className="space-y-2">
                 <div className="flex flex-wrap items-center gap-3">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Order ID: #{order.id}</span>
                    <span className={`px-4 py-1 text-[9px] font-black uppercase tracking-[0.2em] rounded-full bg-indigo-50 text-indigo-700`}>
                       {order.status}
                    </span>
                 </div>
                 <h3 className="text-lg font-black uppercase tracking-tight text-black line-clamp-1">
                    {order.items?.[0]?.product?.name || `Order with ${order.items?.length || 0} items`}
                 </h3>
                 <p className="text-sm font-bold text-gray-400 uppercase tracking-tighter">
                    Placed on: {new Date(order.created_at).toLocaleDateString()} • ₹{Number(order.total_amount).toLocaleString()}
                 </p>
               </div>
            </div>

            <div className="flex flex-wrap gap-4 shrink-0">
               <div className="flex-1 md:flex-none flex items-center justify-center gap-2 px-8 py-3.5 bg-black text-white rounded-full font-bold uppercase tracking-widest text-[11px] hover:bg-gray-800 transition-colors">
                  <Truck size={16} /> Track Order
               </div>
               <div className="flex-1 md:flex-none flex items-center justify-center gap-2 px-8 py-3.5 border border-gray-200 rounded-full font-bold uppercase tracking-widest text-[11px] hover:bg-gray-50 transition-colors">
                  Details <ExternalLink size={14} />
               </div>
            </div>
          </Link>
        )) : (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-100">
             <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <Package size={24} className="text-gray-300" />
             </div>
             <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">No orders found yet</p>
             <button className="mt-6 text-xs font-black uppercase border-b-2 border-black pb-0.5">Start Shopping</button>
          </div>
        )}
      </div>

      {/* Pagination Footer Placeholder */}
      {orders && orders.length > 0 && (
        <div className="text-center pt-10">
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">End of results • Contact support for queries</p>
        </div>
      )}
    </div>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<Loading minHeight="60vh" hasText />}>
      <OrdersPageContent />
    </Suspense>
  );
}
