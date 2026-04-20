"use client";

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { getUserOrder } from '@/lib/api/user';
import { 
  ArrowLeft, Package, Truck, MapPin, Calendar, 
  Tag, Info, CheckCircle2, AlertCircle, Clock,
  ChevronRight, ShoppingBag, ExternalLink, Printer
} from 'lucide-react';
import Loading from '@/components/Loading';
import Image from 'next/image';

const STATUS_DESCRIPTION: Record<string, string> = {
  PENDING: "Your order has been received and is awaiting confirmation.",
  CONFIRMED: "Your order has been confirmed and will be processed soon.",
  PACKAGING: "We are carefully packing your items for shipment.",
  IN_COURIER: "Your package is on its way to the shipping hub.",
  SHIPPED: "Your order is currently in transit to your delivery address.",
  DELIVERED: "Your order has been successfully delivered!",
  COMPLETE: "Order completed. Thank you for shopping with HypeFly!",
  CANCELLED: "This order has been cancelled.",
  RETURNED: "This order has been returned.",
  ON_HOLD: "Your order is temporarily on hold. Contact support for info."
};

function StatusStepper({ currentStatus }: { currentStatus: string }) {
  const steps = [
    { label: 'Confirmed', values: ['CONFIRMED', 'PACKAGING', 'IN_COURIER', 'SHIPPED', 'DELIVERED', 'COMPLETE'] },
    { label: 'Shipped', values: ['SHIPPED', 'DELIVERED', 'COMPLETE'] },
    { label: 'Delivered', values: ['DELIVERED', 'COMPLETE'] }
  ];

  return (
    <div className="flex items-center w-full max-w-lg mt-8 mb-4">
      <div className="flex flex-col items-center relative">
        <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center z-10">
          <CheckCircle2 size={16} />
        </div>
        <span className="absolute -bottom-6 text-[10px] font-black uppercase tracking-widest text-black">Placed</span>
      </div>
      
      {steps.map((step, i) => {
        const isCompleted = step.values.includes(currentStatus);
        return (
          <React.Fragment key={step.label}>
            <div className={`flex-1 h-1 mx-2 rounded-full ${isCompleted ? 'bg-black' : 'bg-gray-100'}`} />
            <div className="flex flex-col items-center relative">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 border-2 ${
                isCompleted ? 'bg-black border-black text-white' : 'bg-white border-gray-100 text-gray-200'
              }`}>
                {isCompleted ? <CheckCircle2 size={16} /> : <div className="w-2 h-2 rounded-full bg-current" />}
              </div>
              <span className={`absolute -bottom-6 text-[10px] font-black uppercase tracking-widest ${
                isCompleted ? 'text-black' : 'text-gray-300'
              }`}>{step.label}</span>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default function OrderDetailPage() {
  const { id } = useParams();
  const router = useRouter();

  const { data: order, isLoading, error } = useQuery({
    queryKey: ['user-order', id],
    queryFn: () => getUserOrder(Number(id)),
    enabled: !!id
  });

  if (isLoading) return <Loading minHeight="70vh" hasText />;

  if (error || !order) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-8">
        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
          <AlertCircle size={40} className="text-gray-300" />
        </div>
        <h2 className="text-2xl font-black uppercase tracking-tight mb-2">Order Not Found</h2>
        <p className="text-gray-500 max-w-sm mb-8">We couldn't find the order you're looking for. It may have been deleted or moved.</p>
        <button 
          onClick={() => router.push('/dashboard/orders')}
          className="px-10 py-4 bg-black text-white rounded-full font-black uppercase tracking-widest text-[11px] hover:translate-y-[-2px] transition-all"
        >
          Back to Orders
        </button>
      </div>
    );
  }

  const isCancelled = order.status === 'CANCELLED';

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-24 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <button 
            onClick={() => router.back()}
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors mb-6 group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to History
          </button>
          <div className="flex flex-wrap items-center gap-4 mb-2">
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-black">
              Order <span className="text-gray-400">#{order.id}</span>
            </h1>
            <span className={`px-5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border ${
              isCancelled ? 'bg-red-50 text-red-600 border-red-100' : 'bg-indigo-50 text-indigo-700 border-indigo-100'
            }`}>
              {order.status}
            </span>
          </div>
          <p className="text-gray-500 font-medium">Placed on {new Date(order.created_at).toLocaleString()}</p>
        </div>

        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-100 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:shadow-xl transition-all">
            <Printer size={16} /> Print Receipt
          </button>
          <button className="flex items-center gap-2 px-8 py-3 bg-black text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:translate-y-[-2px] transition-all shadow-xl shadow-black/10">
            Need Help?
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Status Tracker */}
          <div className="bg-white rounded-[40px] border border-gray-100 p-10 shadow-sm overflow-hidden relative">
             <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-bl-full -z-0 opacity-50" />
             <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-2xl bg-black text-white flex items-center justify-center">
                        <Truck size={20} />
                    </div>
                    <div>
                        <h3 className="text-lg font-black uppercase tracking-tight">Delivery Status</h3>
                        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Tracking ID: {order.tracking_id || 'Awaiting Shipment'}</p>
                    </div>
                </div>

                {!isCancelled ? (
                   <>
                    <p className="text-sm text-gray-600 leading-relaxed font-medium mt-4 max-w-md">
                        {STATUS_DESCRIPTION[order.status] || "Your order is being processed by our team."}
                    </p>
                    <StatusStepper currentStatus={order.status} />
                   </>
                ) : (
                  <div className="flex items-center gap-4 p-6 bg-red-50 rounded-3xl border border-red-100 mt-6">
                     <AlertCircle className="text-red-500" size={24} />
                     <p className="text-[12px] font-black uppercase tracking-tight text-red-700">This order has been cancelled and is no longer being processed.</p>
                  </div>
                )}
             </div>
          </div>

          {/* Items */}
          <div className="space-y-6">
            <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
               Items <span className="text-gray-300">({order.items?.length || 0})</span>
            </h3>
            <div className="space-y-4">
               {order.items?.map((item: any) => (
                  <div key={item.id} className="bg-white rounded-3xl border border-gray-100 p-6 flex flex-col sm:flex-row sm:items-center gap-8 group hover:shadow-lg transition-all">
                     <div className="relative w-28 h-28 bg-gray-50 rounded-2xl overflow-hidden shrink-0 border border-gray-50 p-2">
                        <Image 
                          src={item.product?.images?.[0] || '/placeholder.png'} 
                          alt={item.product?.name} 
                          fill 
                          className="object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" 
                        />
                     </div>
                     <div className="flex-1 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                           <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                              {item.product?.brand?.name || 'In Stock'}
                           </span>
                        </div>
                        <h4 className="text-lg font-black uppercase tracking-tight text-gray-900 leading-tight line-clamp-2">
                           {item.product?.name}
                        </h4>
                        <div className="flex items-center gap-4 text-[11px] font-bold text-gray-400 tracking-widest uppercase">
                           <span>Size: {item.size || 'N/A'}</span>
                           <span className="w-1 h-1 bg-gray-300 rounded-full" />
                           <span>Quantity: {item.quantity}</span>
                        </div>
                     </div>
                     <div className="sm:text-right shrink-0">
                        <p className="text-xl font-black text-gray-900 tracking-tight italic">₹{Number(item.price).toLocaleString()}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Free Delivery Included</p>
                     </div>
                  </div>
               ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
           {/* Order Summary */}
           <div className="bg-black rounded-[40px] p-10 text-white shadow-2xl shadow-black/20">
              <h3 className="text-lg font-black uppercase tracking-tight mb-8 italic flex items-center gap-3">
                 <ShoppingBag size={20} /> Order Summary
              </h3>
              
              <div className="space-y-5 pb-8 border-b border-white/10">
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Subtotal</span>
                    <span className="font-black">₹{Number(order.total_amount).toLocaleString()}</span>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Shipping</span>
                    <span className="font-bold text-green-400 uppercase text-[10px]">FREE</span>
                 </div>
                 {order.promo && (
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-green-400 font-bold uppercase tracking-widest text-[10px]">Promo ({order.promo.code})</span>
                        <span className="font-black text-green-400">-{order.promo.discount_pct}%</span>
                    </div>
                 )}
              </div>

              <div className="pt-8 space-y-6">
                 <div className="flex justify-between items-end">
                    <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Total Paid</span>
                    <span className="text-4xl font-black italic tracking-tighter text-white">₹{Number(order.total_amount).toLocaleString()}</span>
                 </div>
                 <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-3">
                    <Info className="text-indigo-400 shrink-0" size={16} />
                    <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest leading-relaxed">
                       Prices are inclusive of all taxes and duties.
                    </p>
                 </div>
              </div>
           </div>

           {/* Delivery & Billing */}
           <div className="bg-white rounded-[40px] border border-gray-100 p-10 space-y-10 shadow-sm">
              <section>
                 <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-300 mb-6 flex items-center gap-2">
                    <MapPin size={14} /> Shipping Destination
                 </h4>
                 <div className="space-y-2">
                    <p className="font-black text-gray-900">{order.user?.full_name || 'Guest User'}</p>
                    <p className="text-sm font-medium text-gray-500 leading-relaxed italic">
                       {order.address?.street}<br />
                       {order.address?.city}, {order.address?.state} {order.address?.zip}
                    </p>
                    <p className="text-[11px] font-bold text-gray-400 mt-4 flex items-center gap-2 uppercase tracking-widest">
                       Contact: {order.user?.email || 'N/A'}
                    </p>
                 </div>
              </section>

              <section className="pt-10 border-t border-gray-50">
                 <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-300 mb-6 flex items-center gap-2">
                    <AlertCircle size={14} /> Payment Details
                 </h4>
                 <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 flex items-center justify-between">
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Method</p>
                       <p className="text-[11px] font-black uppercase tracking-tight">Cash on Delivery</p>
                    </div>
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-gray-100">
                       <ShoppingBag size={18} className="text-gray-300" />
                    </div>
                 </div>
              </section>
           </div>
        </div>
      </div>
    </div>
  );
}
