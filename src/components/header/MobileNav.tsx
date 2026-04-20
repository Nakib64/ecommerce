"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { X, ChevronDown } from 'lucide-react';
import { NavigationItem } from '@/types';

const MobileNavItem = React.memo(({ item, onClose }: { item: NavigationItem, onClose: () => void }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const hasChildren = useMemo(() => item.children && item.children.length > 0, [item.children]);

    return (
        <div className="border-b border-gray-50 last:border-0">
            <div className="flex items-center justify-between py-5">
                <Link 
                    href={item.href || '#'}
                    onClick={!hasChildren ? onClose : undefined}
                    className={`text-[15px] tracking-widest uppercase ${item.is_bold ? 'font-black' : 'font-bold'} ${item.is_red ? 'text-red-500' : 'text-black'}`}
                >
                    {item.label}
                </Link>
                {hasChildren && (
                    <button 
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="p-2 -mr-2 text-gray-400 active:bg-gray-100 rounded-full"
                    >
                        <ChevronDown size={18} strokeWidth={2.5} className={`transition-transform duration-300 ${isExpanded ? 'rotate-180 text-black' : ''}`} />
                    </button>
                )}
            </div>

            {hasChildren && isExpanded && (
                <div className="pb-4 pl-4 space-y-4 animate-in slide-in-from-top-2 duration-300">
                    {item.children?.map((child, idx: number) => (
                        <Link
                            key={idx}
                            href={child.href || '#'}
                            onClick={onClose}
                            className={`block text-[13px] uppercase tracking-widest active:text-black ${child.is_bold ? 'font-black' : 'font-bold'} ${child.is_red ? 'text-red-500' : 'text-gray-500'}`}
                        >
                            {child.label}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
});

MobileNavItem.displayName = 'MobileNavItem';

const MobileNav = React.memo(({ 
    isOpen, 
    onClose, 
    navigation, 
    logoUrl 
}: { 
    isOpen: boolean; 
    onClose: () => void; 
    navigation: NavigationItem[]; 
    logoUrl?: string;
}) => {
    return (
        <div className={`fixed inset-0 z-100 lg:hidden transition-all duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
            <div className={`absolute left-0 top-0 bottom-0 w-[85%] max-w-[400px] bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <div className="font-black text-[20px] tracking-tighter">
                        {logoUrl ? (
                            <img src={logoUrl} alt="Logo" className="h-[32px] w-auto object-contain" />
                        ) : (
                            <div className="border-2 border-black px-3 py-1">HYPEFLY</div>
                        )}
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <X size={26} strokeWidth={1.5} />
                    </button>
                </div>
                
                <div className="p-8 h-[calc(100vh-100px)] overflow-y-auto">
                    {navigation?.map((item, index) => (
                        <MobileNavItem key={index} item={item} onClose={onClose} />
                    ))}
                </div>
            </div>
        </div>
    );
});

MobileNav.displayName = 'MobileNav';

export default MobileNav;
