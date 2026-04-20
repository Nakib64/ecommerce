"use client";

import React, { useState, useEffect } from 'react';
import { X, Eye, EyeOff } from 'lucide-react';
import Loading from './Loading';
import Image from 'next/image';
import { useGlobalSettings } from '@/hooks/useGlobalSettings';
import { login } from '@/lib/api';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const { syncCartWithServer } = useCart();
  const { syncWishlistWithServer } = useWishlist();
  
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { data: globalData, isLoading: isGlobalLoading } = useGlobalSettings();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      await login({ email, password });
      
      // Sync guest data before reload
      await Promise.all([
        syncCartWithServer(),
        syncWishlistWithServer()
      ]);
      
      // On success, refresh page to update auth state (Header will check for cookie/session)
      window.location.reload();
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || "Invalid email or password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen || isGlobalLoading || !globalData) return null;

  const content = globalData.auth;
  const global = globalData.logo;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4 md:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-300">
      {/* Modal Container */}
      <div className="relative w-full max-w-[900px] h-fit md:h-[580px] bg-white rounded-xl shadow-2xl flex flex-col md:flex-row overflow-hidden animate-in zoom-in-95 duration-300">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 bg-white/10 hover:bg-gray-100 rounded-full transition-colors text-gray-500 md:text-gray-400"
          aria-label="Close modal"
        >
          <X size={24} strokeWidth={2} />
        </button>

        {/* Left Side: Product Image */}
        <div className="hidden md:block w-1/2 h-full relative bg-[#f2f2f2]">
          <Image 
            src={content.backgroundProductImage} 
            alt="Authentication Background" 
            fill 
            className="object-cover mix-blend-multiply p-12 opacity-90"
            unoptimized
          />
          {/* Subtle overlay gradient */}
          <div className="absolute inset-0 bg-linear-to-tr from-black/5 to-transparent pointer-events-none"></div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full md:w-1/2 h-full p-8 md:p-14 flex flex-col items-center justify-center text-center">
          
          {/* Logo Section */}
          <div className="border-2 border-black px-[12px] py-[6px] pb-[4px] flex flex-col items-center justify-center bg-white mb-8">
             <span className="font-black text-[18px] md:text-[20px] leading-none tracking-[-0.01em]">{global?.text}</span>
             <span className="text-[9px] md:text-[10px] font-bold tracking-[0.2em] mt-px text-[#333]">{global?.subtext}</span>
          </div>

          <h3 className="text-[14px] md:text-[15px] font-medium text-gray-500 mb-8 uppercase tracking-wide">
            {content.loginTitle}
          </h3>

          {error && (
            <div className="w-full bg-red-50 text-red-600 text-[12px] p-3 mb-4 rounded-md border border-red-100 text-left">
              {error}
            </div>
          )}

          <form className="w-full space-y-5 flex flex-col items-start" onSubmit={handleLogin}>
            {/* Email Field */}
            <div className="w-full text-left">
              <label className="block text-[12px] md:text-[13px] font-semibold text-gray-700 mb-1.5 px-0.5">{content.emailLabel}</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={content.emailPlaceholder} 
                className="w-full h-[45px] px-4 rounded-md border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-[14px]"
                required
              />
            </div>

            {/* Password Field */}
            <div className="w-full text-left relative">
              <label className="block text-[12px] md:text-[13px] font-semibold text-gray-700 mb-1.5 px-0.5">{content.passwordLabel}</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={content.passwordPlaceholder} 
                  className="w-full h-[45px] px-4 pr-12 rounded-md border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-[14px]"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Toggle and forgot pass */}
            <div className="w-full flex items-center justify-between text-[12px] md:text-[13px] py-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div 
                  className={`relative w-8 h-[18px] rounded-full transition-colors duration-200 ${rememberMe ? 'bg-black' : 'bg-gray-200'}`}
                  onClick={() => setRememberMe(!rememberMe)}
                >
                  <div className={`absolute top-[3px] left-[3px] w-[12px] h-[12px] bg-white rounded-full transition-transform duration-200 ${rememberMe ? 'translate-x-[14px]' : 'translate-x-0'}`}></div>
                </div>
                <span className="text-gray-500 group-hover:text-black">{content.rememberMeLabel}</span>
              </label>
              <button type="button" className="font-semibold text-black hover:underline decoration-1 underline-offset-4">
                {content.forgotPasswordLabel}
              </button>
            </div>

            {/* Login Button */}
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full h-[48px] bg-[#1a1a1a] text-white font-bold rounded-md hover:bg-black transition-all active:scale-[0.98] mt-4 flex items-center justify-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isLoading && <Loading size="sm" minHeight="0" />}
              {content.loginButtonLabel}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
