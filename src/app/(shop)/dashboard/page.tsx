"use client";

import React from 'react';
import { ShoppingBag, Heart, Gift, ArrowRight, Loader2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { getMe, getUserOrders, getWishlist } from '@/lib/api';
import { UI_STRINGS } from '@/constants/ui';

export default function DashboardPage() {
  const { data: user, isLoading: userLoading } = useQuery({ queryKey: ['me'], queryFn: getMe });
  const { data: orders, isLoading: ordersLoading } = useQuery({ queryKey: ['userOrders'], queryFn: () => getUserOrders() });
  const { data: wishlist, isLoading: wishlistLoading } = useQuery({ queryKey: ['wishlist'], queryFn: getWishlist });

  if (userLoading || ordersLoading || wishlistLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-4">
        <Loader2 className="animate-spin text-black" size={40} />
        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest animate-pulse">Synchronizing Dashboard...</p>
      </div>
    );
  }

  const data = UI_STRINGS.dashboard;
  const recentOrders = orders?.slice(0, 3) || [];

  const stats = [
    { label: 'Total Orders', value: orders?.length || 0, link: '/dashboard/orders', color: 'bg-blue-50 text-blue-600', icon: <ShoppingBag /> },
    { label: 'Wishlist', value: wishlist?.length || 0, link: '/dashboard/wishlist', color: 'bg-red-50 text-red-600', icon: <Heart /> },
    { label: 'Hype Points', value: '0', link: '/dashboard/rewards', color: 'bg-green-50 text-green-600', icon: <Gift /> }
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Welcome Header */}
      <div>
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 text-black">
          {data.welcome.replace('{name}', user?.full_name?.split(' ')[0] || 'Member')}
        </h1>
        <p className="text-gray-500 font-medium md:text-lg">
          {data.subtitle}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, i) => (
          <Link key={i} href={stat.link} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group">
            <div className={`w-14 h-14 ${stat.color} rounded-2xl flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform`}>
              {stat.icon}
            </div>
            <p className="text-[12px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">{stat.label}</p>
            <p className="text-4xl font-black text-black">{stat.value}</p>
          </Link>
        ))}
      </div>

      {/* Recent Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Recent Orders */}
        <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="px-8 py-6 border-b border-gray-50 flex items-center justify-between">
            <h2 className="font-black uppercase tracking-widest text-sm">{data.recentOrdersTitle}</h2>
            <Link href="/dashboard/orders" className="text-[12px] font-bold text-gray-400 hover:text-black transition-colors flex items-center gap-1">
              {data.ui.viewAll} <ArrowRight size={14} />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recentOrders.length > 0 ? recentOrders.map((order: any, i: number) => (
              <div key={i} className="px-8 py-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div>
                  <p className="font-bold text-black uppercase text-sm tracking-tight mb-1">Order #{order.id}</p>
                  <p className="text-xs text-gray-500 font-medium">
                    {new Date(order.created_at).toLocaleDateString()} • ₹{parseFloat(order.total_amount).toLocaleString()}
                  </p>
                </div>
                <span className={`px-4 py-1.5 ${order.status === 'DELIVERED' || order.status === 'COMPLETE' ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'} text-[10px] font-black uppercase tracking-widest rounded-full`}>
                  {order.status.replace(/_/g, ' ')}
                </span>
              </div>
            )) : (
              <div className="p-8 text-center text-gray-400 text-sm font-medium">No recent orders found</div>
            )}
          </div>
        </div>

        {/* Account Info Quick Links */}
        <div className="space-y-8">
           <div className="bg-black text-white rounded-3xl p-10 relative overflow-hidden group cursor-pointer shadow-2xl shadow-black/20">
              <div className="relative z-10">
                 <h3 className="text-2xl font-black uppercase tracking-tight mb-4 leading-tight">{data.earlyAccess.title}</h3>
                 <p className="text-gray-400 text-sm font-medium mb-8 leading-relaxed max-w-[280px]">{data.earlyAccess.desc}</p>
                 <button className="bg-white text-black px-8 py-3 rounded-full font-bold uppercase tracking-widest text-[11px] group-hover:scale-105 transition-transform">{data.earlyAccess.button}</button>
              </div>
              <Gift size={120} className="absolute -bottom-8 -right-8 text-white/5 group-hover:rotate-12 group-hover:scale-110 transition-all duration-700" />
           </div>

           <div className="bg-[#f0f0f0] rounded-3xl p-8 border border-gray-100">
              <h3 className="font-black uppercase tracking-widest text-sm mb-6">{data.address.title}</h3>
              {user?.addresses && user.addresses.length > 0 ? (
                <p className="text-sm text-gray-600 leading-relaxed mb-6 font-medium">
                   {user.full_name}<br />
                   {user.addresses[0].street},<br />
                   {user.addresses[0].city}, {user.addresses[0].state} - {user.addresses[0].zip}
                </p>
              ) : (
                <p className="text-sm text-gray-400 leading-relaxed mb-6 font-medium">No saved addresses found.</p>
              )}
              <Link href="/dashboard/settings" className="text-xs font-bold uppercase border-b border-black inline-block pb-0.5">{data.ui.editAddress}</Link>
           </div>
        </div>
      </div>
    </div>
  );
}
