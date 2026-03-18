"use client";

import React from 'react';
import Link from 'next/link';
import { Instagram, Facebook, Mail, MessageCircleQuestion } from 'lucide-react';

export default function Footer() {
  return (
    <>
      {/* Floating Action Buttons */}
     

      <footer className="w-full text-[#d1d5db] pt-16 pb-8 px-6 md:px-12 font-avenir relative z-10">
        <div className="w-full max-w-[1400px] mx-auto">
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
            
            {/* Column 1: Links & Info */}
            <div className="flex flex-col gap-8">
              <div>
                <h4 className="text-white font-bold mb-4 text-[15px]">Quick Links</h4>
                <ul className="flex flex-col gap-2.5 text-[13px] md:text-[14px]">
                  <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Authentication Process</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Shipping Policy</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Return Policy</Link></li>
                </ul>
                <div className="flex gap-4 mt-5">
                  <a href="#" className="p-2 border border-gray-600 rounded-full hover:bg-white hover:text-black transition-colors"><Instagram size={16} /></a>
                  <a href="#" className="p-2 border border-gray-600 rounded-full hover:bg-white hover:text-black transition-colors"><Facebook size={16} /></a>
                  <a href="#" className="p-2 border border-gray-600 rounded-full hover:bg-white hover:text-black transition-colors"><Mail size={16} /></a>
                </div>
              </div>

              <div>
                <h4 className="text-white font-bold mb-3 text-[15px]">Business Inquiries</h4>
                <a href="#" className="inline-flex items-center gap-2 bg-[#00603b] text-white text-[12px] font-bold px-3 py-1.5 rounded-full hover:bg-[#007b4e] transition-colors">
                  <span className="w-4 h-4 bg-white rounded-full flex items-center justify-center"><svg viewBox="0 0 24 24" fill="#00603b" className="w-3 h-3"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771z"></path></svg></span>
                  Chat With Us On Whatsapp
                </a>
                <p className="text-[12px] mt-3">contact@hypefly.co.in</p>
              </div>

              <div>
                <h4 className="text-white font-bold mb-2 text-[15px]">Registered Address</h4>
                <p className="text-[13px] leading-relaxed">
                  HypeFly India Private Limited<br/>
                  Flat 3B, Mukund Building,<br/>
                  20 SV Road, Bandra West,<br/>
                  Mumbai 400050
                </p>
              </div>
            </div>

            {/* Column 2: Popular Products (Yeezy, ASICS, Hoka) */}
            <div className="flex flex-col gap-8">
              <div>
                <h4 className="text-white font-bold mb-4 text-[15px]">Popular Products</h4>
                <h5 className="text-white font-semibold mb-2 text-[14px]">Yeezy</h5>
                <ul className="flex flex-col gap-2.5 text-[13px]">
                  <li><Link href="#" className="hover:text-white transition-colors">Yeezy 350</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Yeezy 380</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Foamrunner</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Slide</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Yeezy 450</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Yeezy 700</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Yeezy 500</Link></li>
                </ul>
              </div>
              <div>
                <h5 className="text-white font-semibold mb-2 text-[14px]">ASICS</h5>
                <ul className="flex flex-col gap-2.5 text-[13px]">
                  <li><Link href="#" className="hover:text-white transition-colors">Gel NYC</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Cumulus 26</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Kayano Gel</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Gel Nimbus</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">GT 2000</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Metaspeed</Link></li>
                </ul>
              </div>
              <div>
                <h5 className="text-white font-semibold mb-2 text-[14px]">Hoka</h5>
                <ul className="flex flex-col gap-2.5 text-[13px]">
                  <li><Link href="#" className="hover:text-white transition-colors">Arahi</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Bondi 8</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Challenger 7</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Clifton 9</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Mach 6</Link></li>
                </ul>
              </div>
            </div>

            {/* Column 3: Air Jordan, New Balance, Streetwear */}
            <div className="flex flex-col gap-8 lg:mt-11"> {/* Push down to align under "Popular Products" visually */}
              <div>
                <h5 className="text-white font-semibold mb-2 text-[14px]">Air Jordan</h5>
                <ul className="flex flex-col gap-2.5 text-[13px]">
                  <li><Link href="#" className="hover:text-white transition-colors">Air Jordan 1 Low</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Air Jordan 1 Mid</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Air Jordan 1 High</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Air Jordan 2</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Air Jordan 3</Link></li>
                </ul>
              </div>
              <div>
                <h5 className="text-white font-semibold mb-2 text-[14px]">New Balance</h5>
                <ul className="flex flex-col gap-2.5 text-[13px]">
                  <li><Link href="#" className="hover:text-white transition-colors">New Balance 550</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">New Balance 530</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">New Balance 2002R</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">New Balance 9060</Link></li>
                </ul>
              </div>
              <div>
                <h5 className="text-white font-semibold mb-2 text-[14px]">Streetwear</h5>
                <ul className="flex flex-col gap-2.5 text-[13px]">
                  <li><Link href="#" className="hover:text-white transition-colors">Represent</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Stussy</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Eric Emanuel</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Essentials</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Drew House</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Palm Angels</Link></li>
                </ul>
              </div>
            </div>

            {/* Column 4: Nike, ON Running, Accessories */}
            <div className="flex flex-col gap-8 lg:mt-11">
              <div>
                <h5 className="text-white font-semibold mb-2 text-[14px]">Nike</h5>
                <ul className="flex flex-col gap-2.5 text-[13px]">
                  <li><Link href="#" className="hover:text-white transition-colors">Nike Dunk High</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Nike Dunk Low</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Nike Air Force 1</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Alpha Fly</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Infinity Run</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Invincible 3</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Pegasus 41</Link></li>
                </ul>
              </div>
              <div>
                <h5 className="text-white font-semibold mb-2 text-[14px]">ON Running</h5>
                <ul className="flex flex-col gap-2.5 text-[13px]">
                  <li><Link href="#" className="hover:text-white transition-colors">Cloud 5</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Cloud Monster</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Cloud Monster 2</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Cloud Nova</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Cloud Runner</Link></li>
                </ul>
              </div>
              <div>
                <h5 className="text-white font-semibold mb-2 text-[14px]">Accessories</h5>
                <ul className="flex flex-col gap-2.5 text-[13px]">
                  <li><Link href="#" className="hover:text-white transition-colors">Rhode Phone Cases</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Stanley Pro Tumbler</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Whoop</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Funko</Link></li>
                </ul>
              </div>
            </div>
            
          </div>

          {/* Bottom Bar Container */}
          <div className="w-full flex flex-col md:flex-row items-center justify-between border-t border-gray-700 pt-8 mt-8 pb-4">
            <div className="border border-white py-2 px-4 mb-4 md:mb-0">
              <h2 className="text-white font-bold text-xl tracking-widest text-center leading-tight">HYPE FLY<br/><span className="text-[10px] font-normal tracking-normal block">India</span></h2>
            </div>
            <div className="text-[12px] text-gray-400">
              © 2026 <span className="text-white font-semibold">HypeFly</span> All rights reserved <span className="ml-2">↑</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
