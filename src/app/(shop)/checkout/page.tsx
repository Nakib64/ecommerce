"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { useCart } from '@/context/CartContext';
import { getAddresses, placeOrder, validatePromo } from '@/lib/api';
import { Address, OrderItemDto, CreateOrderDto } from '@/types';
import { Check, ArrowLeft, ArrowRight, Loader2, Tag, MapPin } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const router = useRouter();

  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null);
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState<number>(0);
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [validatingPromo, setValidatingPromo] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);

  useEffect(() => {
    if (cartItems.length === 0) {
      router.push('/');
      return;
    }
    loadData();
  }, [cartItems, router]);

  const loadData = async () => {
    try {
      const addrData = await getAddresses();
      setAddresses(addrData);
      const defaultAddr = addrData.find(a => a.is_default) || addrData[0];
      if (defaultAddr) setSelectedAddressId(defaultAddr.id);
    } catch (err) {
      console.error("Failed to load checkout data", err);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyPromo = async () => {
    if (!promoCode) return;
    setValidatingPromo(true);
    try {
      const res = await validatePromo(promoCode, cartTotal);
      if (res.valid) {
        setAppliedPromo(promoCode);
        setPromoDiscount(res.discount);
        toast.success("Promo code applied!");
      } else {
        toast.error(res.message || "Invalid promo code");
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to validate promo code");
    } finally {
      setValidatingPromo(false);
    }
  };

  const finalTotal = useMemo(() => Math.max(0, cartTotal - promoDiscount), [cartTotal, promoDiscount]);

  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      toast.error("Please select a shipping address");
      return;
    }

    setPlacingOrder(true);
    try {
      const orderItems: OrderItemDto[] = cartItems.map(item => ({
        productId: Number(item.id),
        quantity: item.quantity
      }));

      const orderData: CreateOrderDto = {
        items: orderItems,
        addressId: selectedAddressId,
        promoCode: appliedPromo || undefined
      };

      const order = await placeOrder(orderData);
      toast.success("Order placed successfully!");
      router.push(`/checkout/success?orderId=${order.id}`);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to place order. Please try again.");
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center">
        <Loader2 className="animate-spin text-black mb-4" size={32} />
        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Loading Checkout...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcfcfc] pb-24 font-avenir text-black">
      {/* Checkout Navbar */}
      <div className="bg-white border-b border-gray-100 py-6 px-4 md:px-12 flex justify-between items-center sticky top-0 z-50">
        <Link href="/" className="inline-flex items-center gap-2 group">
          <div className="border-[1.5px] border-black px-2 py-0.5 flex flex-col items-center">
            <span className="font-black text-xs leading-none tracking-tighter uppercase italic">Originals</span>
            <span className="font-black text-lg leading-none tracking-tighter uppercase">HypeFly</span>
          </div>
        </Link>
        <h1 className="text-[12px] font-black uppercase tracking-[0.3em] hidden sm:block">Checkout - Secure Payment</h1>
        <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Secure</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT: Shipping & Payment */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* 1. Shipping Address */}
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-black text-xs">1</div>
                  <h2 className="text-xl font-bold uppercase tracking-tight">Shipping Address</h2>
                </div>
                <button className="text-[11px] font-black uppercase tracking-widest border-b-2 border-black pb-1 hover:opacity-50 transition-opacity">
                  Add New
                </button>
              </div>

              {addresses.length === 0 ? (
                <div className="border-2 border-dashed border-gray-100 rounded-2xl p-12 text-center bg-white">
                    <p className="text-gray-400 text-sm mb-6 font-medium italic">You haven't saved any addresses yet.</p>
                    <button className="px-8 py-3 bg-black text-white text-[11px] font-black uppercase tracking-widest rounded-sm hover:-translate-y-1 transition-transform shadow-xl">
                        Add My First Address
                    </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div 
                      key={addr.id}
                      onClick={() => setSelectedAddressId(addr.id)}
                      className={`relative p-6 rounded-2xl border-2 transition-all cursor-pointer group ${
                        selectedAddressId === addr.id 
                          ? 'border-black bg-white shadow-xl translate-y-[-2px]' 
                          : 'border-gray-50 bg-white hover:border-gray-200'
                      }`}
                    >
                      {selectedAddressId === addr.id && (
                        <div className="absolute top-4 right-4 bg-black text-white rounded-full p-1">
                          <Check size={12} strokeWidth={4} />
                        </div>
                      )}
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-xl transition-colors ${selectedAddressId === addr.id ? 'bg-black text-white' : 'bg-gray-50 text-gray-400'}`}>
                           <MapPin size={20} strokeWidth={1.5} />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[13px] font-bold text-gray-900 mb-1">{addr.street}</span>
                          <span className="text-[12px] text-gray-500 font-medium leading-relaxed italic">{addr.city}, {addr.state} {addr.zip}</span>
                          {addr.is_default && (
                            <span className="mt-4 inline-block px-2.5 py-0.5 bg-indigo-50 text-indigo-500 text-[9px] font-black uppercase tracking-wider rounded-full w-fit">Default Address</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* 2. Payment Method */}
            <section className="opacity-50 pointer-events-none grayscale">
               <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center font-black text-xs">2</div>
                  <h2 className="text-xl font-bold uppercase tracking-tight">Payment Method</h2>
                </div>
                <div className="bg-white border border-gray-100 rounded-2xl p-8 flex items-center justify-center">
                    <p className="text-[11px] font-black uppercase tracking-widest text-gray-400 italic">Cash on Delivery (Default)</p>
                </div>
            </section>

          </div>

          {/* RIGHT: Order Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit space-y-8">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-2xl shadow-gray-100 overflow-hidden">
               <div className="p-8 border-b border-gray-50">
                  <h3 className="text-lg font-black uppercase tracking-tight mb-6 italic">Order Summary</h3>
                  
                  <div className="space-y-4 mb-8">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex justify-between gap-4">
                        <div className="flex gap-4">
                           <div className="w-14 h-14 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0 border border-gray-50 p-1">
                              <img src={item.image} alt="" className="w-full h-full object-contain mix-blend-multiply" />
                           </div>
                           <div className="flex flex-col">
                              <span className="text-[13px] font-bold text-gray-900 line-clamp-1 leading-tight mb-1">{item.name}</span>
                              <span className="text-[11px] text-gray-400 font-medium uppercase tracking-tighter italic">Size: {item.size} × {item.quantity}</span>
                           </div>
                        </div>
                        <span className="text-[13px] font-bold text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>

                  {/* Promo Section */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">Promo Code</label>
                    <div className="flex gap-2">
                       <input 
                         type="text" 
                         value={promoCode}
                         onChange={(e) => setPromoCode(e.target.value)}
                         placeholder="Enter code"
                         disabled={!!appliedPromo}
                         className="flex-1 h-11 bg-gray-50 rounded-xl px-4 text-xs font-bold focus:bg-white focus:ring-2 focus:ring-black/5 transition-all outline-none border border-gray-50 disabled:opacity-50"
                       />
                       <button 
                        onClick={handleApplyPromo}
                        disabled={validatingPromo || !!appliedPromo}
                        className="px-6 h-11 bg-black text-white text-[11px] font-black uppercase tracking-widest rounded-xl hover:bg-gray-800 transition-all shadow-lg active:scale-95 disabled:opacity-50"
                       >
                         {validatingPromo ? <Loader2 className="animate-spin" size={14} /> : (appliedPromo ? 'Applied' : 'Apply')}
                       </button>
                    </div>
                  </div>
               </div>

               <div className="p-8 bg-gray-50/50 space-y-4">
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="text-gray-900 font-bold">₹{cartTotal.toLocaleString()}</span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-green-600 font-bold flex items-center gap-2">
                        <Tag size={14} />
                        Promo Discount
                      </span>
                      <span className="text-green-600 font-bold">-₹{promoDiscount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-gray-500">Shipping</span>
                    <span className="text-gray-900 font-bold">Calculated at next step</span>
                  </div>
                  <div className="h-px bg-gray-200 my-4 shadow-[0_1px_2px_rgba(0,0,0,0.05)]" />
                  <div className="flex justify-between items-end">
                    <div className="flex flex-col">
                      <span className="text-[11px] font-black uppercase tracking-widest text-gray-400">Total Payable</span>
                      <span className="text-sm text-gray-400 font-medium italic mt-px">GST & Duties included</span>
                    </div>
                    <span className="text-3xl font-black italic tracking-tighter">₹{finalTotal.toLocaleString()}</span>
                  </div>
               </div>

               <div className="p-8 pt-0 bg-gray-50/50">
                  <button 
                    disabled={placingOrder || !selectedAddressId}
                    onClick={handlePlaceOrder}
                    className="w-full bg-black text-white py-5 rounded-2xl text-[12px] font-black uppercase tracking-[0.25em] flex items-center justify-center gap-3 hover:translate-y-[-4px] active:translate-y-[0px] transition-all shadow-2xl shadow-gray-200 disabled:opacity-30 disabled:pointer-events-none group"
                  >
                    {placingOrder ? (
                      <Loader2 className="animate-spin" size={18} />
                    ) : (
                      <>
                        Complete Purchase
                        <ArrowRight size={18} className="group-hover:translate-x-2 transition-all" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-[10px] text-gray-400 font-bold px-8 mt-6 uppercase leading-relaxed tracking-widest">
                    By clicking complete purchase, you agree to our terms & conditions.
                  </p>
               </div>
            </div>

            <Link 
              href="/"
              className="flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
            >
              <ArrowLeft size={14} />
              Continue Shopping
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
