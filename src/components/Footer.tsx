"use client";

import React from 'react';
import Link from 'next/link';
import { Instagram, Facebook, Mail, MessageCircleQuestion } from 'lucide-react';

export default function Footer() {
  return (
    <>
      {/* Floating Action Buttons */}


      <footer className="w-full bg-[#161b22] text-[#d1d5db] pt-16 pb-8 px-6 md:px-12 font-avenir">
        <div className="w-full max-w-[1400px] mx-auto">
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

            {/* Column 1: Quick Links & Socials */}
            <div>
              <h4 className="text-white font-bold mb-6 text-[15px]">Quick Links</h4>
              <ul className="flex flex-col gap-3 text-[14px]">
                <li><Link href="/product" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/product" className="hover:text-white transition-colors">Contact Us</Link></li>
                <li><Link href="/product" className="hover:text-white transition-colors">Authentication Process</Link></li>
                <li><Link href="/product" className="hover:text-white transition-colors">Shipping Policy</Link></li>
                <li><Link href="/product" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
                <li><Link href="/product" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/product" className="hover:text-white transition-colors">Return Policy</Link></li>
              </ul>
              <div className="flex gap-4 mt-8">
                <a href="/product" className="p-2 border border-gray-600 rounded-full hover:bg-white hover:text-black transition-colors"><Instagram size={18} /></a>
                <a href="/product" className="p-2 border border-gray-600 rounded-full hover:bg-white hover:text-black transition-colors"><Facebook size={18} /></a>
                <a href="/product" className="p-2 border border-gray-600 rounded-full hover:bg-white hover:text-black transition-colors"><Mail size={18} /></a>
              </div>
            </div>

            {/* Column 2: Business & Address */}
            <div className="flex flex-col gap-8">
              <div>
                <h4 className="text-white font-bold mb-4 text-[15px]">Business Inquiries</h4>
                <a href="/product" className="inline-flex items-center gap-2 bg-[#00603b] text-white text-[12px] font-bold px-4 py-2 rounded-full hover:bg-[#007b4e] transition-colors mb-4">
                  <span className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="#00603b" className="w-3 h-3"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771z"></path></svg>
                  </span>
                  Chat With Us On Whatsapp
                </a>
                <p className="text-[14px] text-gray-400">contact@hypefly.co.in</p>
              </div>

              <div>
                <h4 className="text-white font-bold mb-4 text-[15px]">Registered Address</h4>
                <p className="text-[14px] leading-relaxed text-gray-400">
                  HypeFly India Private Limited<br />
                  Flat 3B, Mukund Building,<br />
                  20 SV Road, Bandra West,<br />
                  Mumbai 400050
                </p>
              </div>
            </div>

            {/* Column 3: Products Part 1 */}
            <div className="flex flex-col gap-8">
              <div>
                <h4 className="text-white font-bold mb-4 text-[15px]">Popular Sneakers</h4>
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <h5 className="text-white font-semibold mb-2 text-[14px]">Yeezy</h5>
                    <ul className="flex flex-col gap-2 text-[13px] text-gray-400">
                      <li><Link href="/product" className="hover:text-white transition-colors">Yeezy 350</Link></li>
                      <li><Link href="/product" className="hover:text-white transition-colors">Yeezy 380</Link></li>
                      <li><Link href="/product" className="hover:text-white transition-colors">Foamrunner</Link></li>
                      <li><Link href="/product" className="hover:text-white transition-colors">Slide</Link></li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-white font-semibold mb-2 text-[14px]">Air Jordan</h5>
                    <ul className="flex flex-col gap-2 text-[13px] text-gray-400">
                      <li><Link href="/product" className="hover:text-white transition-colors">Air Jordan 1 Low</Link></li>
                      <li><Link href="/product" className="hover:text-white transition-colors">Air Jordan 1 Mid</Link></li>
                      <li><Link href="/product" className="hover:text-white transition-colors">Air Jordan 1 High</Link></li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-white font-semibold mb-2 text-[14px]">Nike</h5>
                    <ul className="flex flex-col gap-2 text-[13px] text-gray-400">
                      <li><Link href="/product" className="hover:text-white transition-colors">Nike Dunk High</Link></li>
                      <li><Link href="/product" className="hover:text-white transition-colors">Nike Dunk Low</Link></li>
                      <li><Link href="/product" className="hover:text-white transition-colors">Nike Air Force 1</Link></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 4: Products Part 2 & Categories */}
            <div className="flex flex-col gap-8">
               <h4 className="text-white font-bold mb-4 text-[15px]">More Categories</h4>
               <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                  <div>
                    <h5 className="text-white font-semibold mb-2 text-[14px]">Performance</h5>
                    <ul className="flex flex-col gap-2 text-[13px] text-gray-400">
                      <li><Link href="/product" className="hover:text-white transition-colors">ASICS</Link></li>
                      <li><Link href="/product" className="hover:text-white transition-colors">Hoka</Link></li>
                      <li><Link href="/product" className="hover:text-white transition-colors">ON Running</Link></li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-white font-semibold mb-2 text-[14px]">Lifestyle</h5>
                    <ul className="flex flex-col gap-2 text-[13px] text-gray-400">
                      <li><Link href="/product" className="hover:text-white transition-colors">New Balance</Link></li>
                      <li><Link href="/product" className="hover:text-white transition-colors">Streetwear</Link></li>
                      <li><Link href="/product" className="hover:text-white transition-colors">Accessories</Link></li>
                    </ul>
                  </div>
               </div>
            </div>

          </div>

          {/* Bottom Bar Container */}
          <div className="w-full flex flex-col md:flex-row items-center justify-between border-t border-gray-800 pt-8 mt-8 pb-4">
            <div className="border border-white/20 py-2 px-6 mb-6 md:mb-0">
              <h2 className="text-white font-bold text-xl tracking-[0.2em] text-center leading-tight">HYPE FLY<br /><span className="text-[10px] font-normal tracking-wide block uppercase opacity-60">India</span></h2>
            </div>
            <div className="text-[12px] text-gray-500 flex items-center gap-4">
              <span>© 2026 <span className="text-white font-medium">HypeFly</span> All rights reserved</span>
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center hover:bg-white hover:text-black transition-all group"
              >
                <span className="group-hover:-translate-y-0.5 transition-transform">↑</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
