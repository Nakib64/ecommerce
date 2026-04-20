"use client";

import React, { useCallback, useMemo } from 'react';
import Link from 'next/link';
import { Instagram, Facebook, Mail } from 'lucide-react';
import { useGlobalSettings } from '@/hooks/useGlobalSettings';

interface CategoryItem {
  name: string;
  links: string[];
}

interface ColumnItem {
  title: string;
  categories: CategoryItem[];
}

const FooterCategoryColumn = React.memo(({ title, categories }: { title: string, categories: CategoryItem[] }) => (
  <div className="flex flex-col gap-8">
    <div>
      <h4 className="text-white font-bold mb-4 text-[15px]">{title}</h4>
      <div className="grid grid-cols-1 gap-6">
        {categories.map((cat, i) => (
          <div key={i}>
            <h5 className="text-white font-semibold mb-2 text-[14px]">{cat.name}</h5>
            <ul className="flex flex-col gap-2 text-[13px] text-gray-400">
              {cat.links.map(link => (
                <li key={link}>
                  <Link href={`/collections/${link.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-white transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </div>
));

FooterCategoryColumn.displayName = 'FooterCategoryColumn';

function FooterComponent() {
  const { data: global, isLoading } = useGlobalSettings();

  const handleScrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (isLoading || !global) return null;

  const ui = global.ui.strings || {};
  const footerAddress = global.footer.address || {};
  const socialLinks = global.footer.socials || {};
  const footerColumns = global.footer.columns || [];

  return (
    <footer className="w-full bg-[#161b22] text-[#d1d5db] pt-16 pb-8 px-6 md:px-12 font-avenir">
      <div className="w-full max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Quick Links & Socials */}
          <div>
            <h4 className="text-white font-bold mb-6 text-[15px]">Follow Us</h4>
            <div className="flex gap-4 mt-8">
              {socialLinks.instagram && (
                <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="p-2 border border-gray-600 rounded-full hover:bg-white hover:text-black transition-colors"><Instagram size={18} /></a>
              )}
              {socialLinks.facebook && (
                <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="p-2 border border-gray-600 rounded-full hover:bg-white hover:text-black transition-colors"><Facebook size={18} /></a>
              )}
              <a href={`mailto:${ui.business_email || 'support@hypefly.com'}`} className="p-2 border border-gray-600 rounded-full hover:bg-white hover:text-black transition-colors"><Mail size={18} /></a>
            </div>
          </div>

          {/* Business Contact & Address */}
          <div className="flex flex-col gap-8">
            <div>
              <h4 className="text-white font-bold mb-4 text-[15px]">Business Inquiries</h4>
              {ui.whatsapp_url && (
                <a href={ui.whatsapp_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#00603b] text-white text-[12px] font-bold px-4 py-2 rounded-full hover:bg-[#007b4e] transition-colors mb-4">
                  <span className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="#00603b" className="w-3 h-3"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771z"></path></svg>
                  </span>
                  Chat on WhatsApp
                </a>
              )}
              <p className="text-[14px] text-gray-400 break-all">{ui.business_email || 'support@hypefly.com'}</p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4 text-[15px]">Registered Address</h4>
              <p className="text-[14px] leading-relaxed text-gray-400 uppercase font-medium">
                {footerAddress.company ? <><span className="font-bold text-white/80">{footerAddress.company}</span><br /></> : null}
                {footerAddress.street ? <>{footerAddress.street},<br /></> : null}
                {footerAddress.area ? <>{footerAddress.area},<br /></> : null}
                {footerAddress.city ? <>{footerAddress.city} {footerAddress.zip}</> : null}
              </p>
            </div>
          </div>

          {/* Dynamic Sections from Backend */}
          {footerColumns.map((col: ColumnItem, i: number) => (
             <FooterCategoryColumn 
                key={i}
                title={col.title} 
                categories={col.categories} 
             />
          ))}
        </div>

        <div className="w-full flex flex-col md:flex-row items-center justify-between border-t border-gray-800 pt-8 mt-8 pb-4">
          <div className="border border-white/20 py-2 px-6 mb-6 md:mb-0">
            {global.logo.image_url ? (
              <img src={global.logo.image_url} alt="Logo" className="h-[40px] w-auto brightness-0 invert opacity-80" />
            ) : (
              <h2 className="text-white font-bold text-xl tracking-[0.2em] text-center leading-tight">
                {global.logo.text}<br /><span className="text-[10px] font-normal tracking-wide block uppercase opacity-60">{global.logo.subtext}</span>
              </h2>
            )}
          </div>
          <div className="text-[12px] text-gray-500 flex items-center gap-4">
            <span>© {new Date().getFullYear()} {footerAddress.company || global.logo.text}. All Rights Reserved.</span>
            <button 
              onClick={handleScrollToTop}
              className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center hover:bg-white hover:text-black transition-all group"
            >
              <span className="group-hover:-translate-y-0.5 transition-transform">↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

const Footer = React.memo(FooterComponent);
export default Footer;
