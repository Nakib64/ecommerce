"use client";

import React, { useState, useEffect } from 'react';
import { User as UserIcon, MapPin, Bell, Shield, Save, Loader2 } from 'lucide-react';
import { getMe, updateProfile, getAddresses, updateAddress } from '@/lib/api';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export default function SettingsPage() {
  const queryClient = useQueryClient();
  
  const { data: user, isLoading: isUserLoading } = useQuery({
    queryKey: ['me'],
    queryFn: getMe,
  });

  const { data: addresses, isLoading: isAddrLoading } = useQuery({
    queryKey: ['addresses'],
    queryFn: getAddresses,
  });

  const profileMutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['me'] }),
  });

  const addressMutation = useMutation({
    mutationFn: (data: any) => updateAddress(data.id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['addresses'] }),
  });

  if (isUserLoading || isAddrLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-gray-400" size={32} />
      </div>
    );
  }

  const defaultAddress = addresses?.find(a => a.is_default) || addresses?.[0];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-2 text-black">
          Account <span className="text-gray-400">Settings</span>
        </h1>
        <p className="text-gray-500 font-medium md:text-lg">Update your profile, addresses and preferences.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
        {/* Left Column: Forms */}
        <div className="xl:col-span-2 space-y-10">
          
          {/* Section: Profile Info */}
          <section className="bg-white rounded-3xl border border-gray-100 p-8 md:p-10 shadow-sm relative overflow-hidden">
             <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center">
                   <UserIcon size={24} />
                </div>
                <h2 className="text-xl font-black uppercase tracking-tight">Personal Information</h2>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Full Name</label>
                   <input 
                    type="text" 
                    defaultValue={user?.full_name} 
                    className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none focus:ring-2 ring-black transition-all font-bold text-sm" 
                   />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Email Address</label>
                   <input 
                    type="email" 
                    defaultValue={user?.email} 
                    disabled
                    className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none cursor-not-allowed opacity-60 font-bold text-sm" 
                   />
                </div>
             </div>
          </section>

          {/* Section: Shipping Address */}
          <section className="bg-white rounded-3xl border border-gray-100 p-8 md:p-10 shadow-sm">
             <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center">
                   <MapPin size={24} />
                </div>
                <h2 className="text-xl font-black uppercase tracking-tight">Shipping Address</h2>
             </div>
             
             <div className="space-y-6">
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Street Address</label>
                   <input 
                    type="text" 
                    defaultValue={defaultAddress?.street} 
                    className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none focus:ring-2 ring-black transition-all font-bold text-sm" 
                   />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">City</label>
                      <input 
                        type="text" 
                        defaultValue={defaultAddress?.city} 
                        className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none focus:ring-2 ring-black transition-all font-bold text-sm" 
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">State</label>
                      <input 
                        type="text" 
                        defaultValue={defaultAddress?.state} 
                        className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none focus:ring-2 ring-black transition-all font-bold text-sm" 
                      />
                   </div>
                   <div className="space-y-2 col-span-2 md:col-span-1">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Zip Code</label>
                      <input 
                        type="text" 
                        defaultValue={defaultAddress?.zip} 
                        className="w-full bg-gray-50 border-none p-4 rounded-xl outline-none focus:ring-2 ring-black transition-all font-bold text-sm" 
                      />
                   </div>
                </div>
             </div>
          </section>

          <div className="flex justify-end">
             <button 
                className="flex items-center gap-3 bg-black text-white px-10 py-4 rounded-full font-black uppercase tracking-[0.2em] text-[12px] hover:shadow-2xl hover:bg-gray-800 transition-all active:scale-[0.98] disabled:opacity-50"
                onClick={() => {
                  // In a real app, collect values and call profileMutation & addressMutation
                  alert('Settings updated successfully (demo)');
                }}
              >
                <Save size={18} /> Save Changes
             </button>
          </div>
        </div>

        {/* Right Column: Mini Panels */}
        <div className="space-y-10">
           {/* Section: Size Preferences */}
           <section className="bg-[#f0f0f0] rounded-3xl p-8 border border-gray-100">
              <h3 className="font-black uppercase tracking-widest text-[12px] mb-6 text-gray-400 flex items-center gap-2">
                 <Shield size={16} /> Size Preferences
              </h3>
              <div className="space-y-6">
                 <div>
                    <p className="text-[10px] font-black uppercase text-gray-400 mb-2">Shoe Size (UK)</p>
                    <div className="flex flex-wrap gap-2">
                       {['UK 8', 'UK 9', 'UK 9.5', 'UK 10'].map(size => (
                          <button key={size} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${size === 'UK 9.5' ? 'bg-black text-white scale-110' : 'bg-white text-black hover:bg-gray-200'}`}>
                             {size}
                          </button>
                       ))}
                    </div>
                 </div>
                 <div>
                    <p className="text-[10px] font-black uppercase text-gray-400 mb-2">Apparel Size</p>
                    <div className="flex flex-wrap gap-2">
                       {['S', 'M', 'L', 'XL'].map(size => (
                          <button key={size} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${size === 'L' ? 'bg-black text-white scale-110' : 'bg-white text-black hover:bg-gray-200'}`}>
                             {size}
                          </button>
                       ))}
                    </div>
                 </div>
              </div>
           </section>

           {/* Section: Notifications */}
           <section className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <h3 className="font-black uppercase tracking-widest text-[12px] mb-6 text-gray-400 flex items-center gap-2">
                 <Bell size={16} /> Notification Settings
              </h3>
              <div className="space-y-6">
                 {['Order Updates', 'New Arrivals', 'Stock Alerts', 'Marketing'].map((label, i) => (
                    <div key={label} className="flex items-center justify-between">
                       <span className="text-xs font-bold text-black uppercase tracking-tighter">{label}</span>
                       <div className={`w-10 h-5 rounded-full relative transition-colors duration-300 cursor-pointer ${i < 3 ? 'bg-black' : 'bg-gray-200'}`}>
                          <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all duration-300 ${i < 3 ? 'left-6' : 'left-1'}`} />
                       </div>
                    </div>
                 ))}
              </div>
           </section>
        </div>
      </div>
    </div>
  );
}
