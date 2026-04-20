"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Package,
  ShoppingBasket,
  Presentation,
  UserPlus,
  Users,
  Settings,
  Link as LinkIcon,
  Megaphone,
  Image as ImageIcon,
  DollarSign,
  BarChart3,
  RefreshCw,
  Trash2,
  ChevronRight,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { getAdminOrdersSummary } from '@/lib/api/admin';

interface MenuItem {
  label: string;
  icon: any;
  href?: string;
  badge?: string | number;
  submenu?: { label: string; href: string; badge?: string | number; statusKey?: string }[];
}

const INITIAL_MENU_ITEMS: MenuItem[] = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/admin' },
  { 
    label: 'Orders', 
    icon: ShoppingBag, 
    submenu: [
      { label: 'All Orders', href: '/admin/orders', statusKey: 'ALL' },
      { label: 'Pending', href: '/admin/orders/pending', statusKey: 'PENDING' },
      { label: 'Confirmed', href: '/admin/orders/confirmed', statusKey: 'CONFIRMED' },
      { label: 'Packaging', href: '/admin/orders/packaging', statusKey: 'PACKAGING' },
      { label: 'On Hold', href: '/admin/orders/on-hold', statusKey: 'ON_HOLD' },
      { label: 'In Courier', href: '/admin/orders/in-courier', statusKey: 'IN_COURIER' },
      { label: 'Shipped', href: '/admin/orders/shipped', statusKey: 'SHIPPED' },
      { label: 'Delivered', href: '/admin/orders/delivered', statusKey: 'DELIVERED' },
      { label: 'Cancelled', href: '/admin/orders/cancelled', statusKey: 'CANCELLED' },
      { label: 'Returned', href: '/admin/orders/returned', statusKey: 'RETURNED' },
      { label: 'Complete', href: '/admin/orders/complete', statusKey: 'COMPLETE' },
      { label: 'Incomplete Orders', href: '/admin/orders/incomplete', statusKey: 'INCOMPLETE' },
    ]
  },
  { 
    label: 'Products', 
    icon: Package, 
    submenu: [
      { label: 'All Products', href: '/admin/products' },
      { label: 'Add New Product', href: '/admin/products/new' },
      { label: 'Categories', href: '/admin/products/categories' },
      { label: 'Product Types', href: '/admin/products/types' },
      { label: 'Brands', href: '/admin/products/brands' },
      { label: 'Sizes', href: '/admin/products/sizes' },
      { label: 'Barcode', href: '/admin/products/barcode' },
      { label: 'Reviews', href: '/admin/products/reviews' },
    ]
  },
  { label: 'Customers', icon: Users, href: '/admin/customers' },
  { 
    label: 'Website Setting', 
    icon: Settings, 
    submenu: [
      { label: 'General Setting', href: '/admin/settings/general' },
      { label: 'Navbar Links', href: '/admin/settings/navigation' },
      { label: 'Landing Page', href: '/admin/settings/landing-page' },
      { label: 'Policies & Content', href: '/admin/settings/policies' },
      { label: 'Social Media', href: '/admin/settings/social-media' },
      { label: 'Contact', href: '/admin/settings/contact' },
      { label: 'Shipping Charge', href: '/admin/settings/shipping-charge' },
    ]
  },
  { label: 'API Integration', icon: LinkIcon, href: '/admin/api' },
  { label: 'Banner & Ads', icon: ImageIcon, href: '/admin/banners' },
  { 
    label: 'Reports', 
    icon: BarChart3, 
    submenu: [
      { label: 'Stock Report', href: '/admin/reports/stock' },
      { label: 'Stock Alert', href: '/admin/reports/stock-alert' },
      { label: 'Sales Reports', href: '/admin/reports/sales' },
      { label: 'Loss/Profit', href: '/admin/reports/loss-profit' },
    ]
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);

  const toggleSubmenu = (label: string) => {
    setOpenSubmenu(prev => prev === label ? null : label);
  };

  useEffect(() => {
    const activeItem = menuItems.find(item => 
      item.submenu?.some(sub => sub.href === pathname)
    );
    if (activeItem) {
      setOpenSubmenu(activeItem.label);
    }
  }, [pathname, menuItems]);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const summary = await getAdminOrdersSummary();
        setMenuItems(prev => prev.map(item => {
          if (item.label === 'Orders' && item.submenu) {
            return {
              ...item,
              submenu: item.submenu.map(sub => ({
                ...sub,
                badge: sub.statusKey ? summary[sub.statusKey] : sub.badge
              }))
            };
          }
          return item;
        }));
      } catch (error) {
        console.error('Failed to fetch order summary for sidebar:', error);
      }
    };

    fetchSummary();
    const interval = setInterval(fetchSummary, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <aside className="fixed lg:static left-0 top-0 h-screen lg:h-full w-64 bg-[#3d5af1] text-white/70 flex flex-col z-50 transition-all duration-300">
      {/* Brand Section */}
      <div className="p-8 mb-4">
        <Link href="/" className="inline-flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center font-black text-white text-xs">
            HF
          </div>
          <span className="font-black text-xl tracking-tighter uppercase text-white">HypeFly</span>
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 mb-4 space-y-1.5 overflow-y-auto hide-scrollbar">
        {menuItems.map((item) => {
          const isOpen = openSubmenu === item.label;
          const hasSubmenu = !!item.submenu;
          const isActive = pathname === item.href || (item.href !== '/admin' && item.href && pathname.startsWith(item.href));
          
          return (
            <div key={item.label} className="w-full">
              {hasSubmenu ? (
                <button
                  onClick={() => toggleSubmenu(item.label)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group hover:bg-white/10 hover:text-white ${
                    isOpen ? 'bg-white/10 text-white' : ''
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <item.icon size={20} className={isOpen ? 'text-white' : 'opacity-80 group-hover:opacity-100'} />
                    <span className="text-[14px] font-semibold">{item.label}</span>
                  </div>
                  {isOpen ? <ChevronDown size={14} className="opacity-60" /> : <ChevronRight size={14} className="opacity-40" />}
                </button>
              ) : (
                <Link 
                  href={item.href || '#'}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group hover:bg-white/10 hover:text-white ${
                    isActive ? 'bg-white text-blue-600 shadow-xl shadow-black/10' : ''
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <item.icon size={20} className={isActive ? 'text-blue-600' : 'opacity-80 group-hover:opacity-100'} />
                    <span className="text-[14px] font-semibold">{item.label}</span>
                  </div>
                  {item.badge && Number(item.badge) > 0 && (
                     <span className={`px-2 py-0.5 text-[10px] font-black rounded-lg leading-none ${
                       isActive ? 'bg-blue-600 text-white' : 'bg-red-500 text-white'
                     }`}>
                       {item.badge}
                     </span>
                  )}
                </Link>
              )}

              {/* Submenu */}
              {hasSubmenu && (
                <div 
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-height-auto mt-1 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                  style={{ maxHeight: isOpen ? '2000px' : '0' }}
                >
                  <div className="ml-5 border-l border-white/10 pl-4 space-y-1">
                    {item.submenu?.map((sub) => {
                      const isSubActive = pathname === sub.href;
                      return (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className={`flex items-center justify-between py-2.5 text-[13px] hover:text-white transition-colors group/sub ${
                            isSubActive ? 'text-white font-bold' : 'text-white/60'
                          }`}
                        >
                          <span>{sub.label}</span>
                          {sub.badge && Number(sub.badge) > 0 && (
                             <span className="px-1.5 py-0.5 bg-white/10 text-white text-[10px] font-bold rounded-md leading-none">
                               {sub.badge}
                             </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer Branding */}
      <div className="p-6 border-t border-white/10">
        <div className="flex items-center gap-3 px-4 text-white/40">
           <Package size={16} />
           <p className="text-[11px] font-bold uppercase tracking-widest">Version 2.0.1</p>
        </div>
      </div>
    </aside>
  );
}
