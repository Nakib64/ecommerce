"use client";

import React, { useState, useEffect } from 'react';
import AdminTable from '@/components/admin/AdminTable';
import { getAdminBanners } from '@/lib/api';
import { Banner } from '@/types';
import { Plus, Search, Image as ImageIcon, Edit, Trash2, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function AdminBannersPage() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    setLoading(true);
    try {
      const data = await getAdminBanners();
      setBanners(data);
    } catch (error) {
      console.error('Failed to fetch banners:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBanners = banners.filter(b => {
    const matchesSearch = 
      b.category_name.toLowerCase().includes(search.toLowerCase()) || 
      b.category_link.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'ALL' || b.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const columns = [
    {
      header: 'Banner',
      accessor: (b: Banner) => (
        <div className="flex items-center gap-3">
          <div className="w-20 h-10 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0 border border-gray-100">
            {b.image_url ? (
              <img src={b.image_url} alt={b.category_name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <ImageIcon size={16} />
              </div>
            )}
          </div>
          <div className="flex flex-col">
            <span className="text-[13px] font-bold text-gray-900 leading-none mb-1">{b.category_name}</span>
            <span className="text-[10px] font-medium text-gray-400 italic">{b.category_link}</span>
          </div>
        </div>
      )
    },
    {
      header: 'Placement Type',
      accessor: (b: Banner) => (
        <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest ${
          b.type === 'HERO' ? 'bg-indigo-50 text-indigo-600' : 'bg-emerald-50 text-emerald-600'
        }`}>
          {b.type.replace('_', ' ')}
        </span>
      )
    },
    {
       header: 'Order',
       accessor: (b: Banner) => <span className="font-bold text-gray-900">{b.display_order}</span>
    },
    {
      header: 'Actions',
      className: 'text-right',
      accessor: (b: Banner) => (
        <div className="flex items-center justify-end gap-2 pr-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <Link 
            href={`/admin/banners/${b.id}`}
            className="p-1.5 hover:bg-indigo-50 hover:text-indigo-600 rounded-md transition-colors text-gray-400"
          >
            <Edit size={14} />
          </Link>
          <button 
            className="p-1.5 hover:bg-red-50 hover:text-red-600 rounded-md transition-colors text-gray-400"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="relative group w-full md:w-80">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-black transition-colors">
              <Search size={15} />
            </div>
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search banners..." 
              className="h-10 w-full bg-white border border-gray-100 rounded-lg px-9 text-[12px] focus:outline-none focus:ring-1 focus:ring-indigo-500/20 focus:bg-white focus:border-indigo-500/30 transition-all shadow-xs"
            />
          </div>
          <select 
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="h-10 px-4 bg-white border border-gray-100 rounded-lg text-[12px] font-bold text-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/20 shadow-xs"
          >
            <option value="ALL">All Placements</option>
            <option value="HERO">Hero Banners</option>
            <option value="SECTION_SLIDER">Section Sliders</option>
          </select>
        </div>
        <Link 
          href="/admin/banners/new"
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
        >
          <Plus size={16} /> Add Banner
        </Link>
      </div>

      <AdminTable 
        data={filteredBanners} 
        columns={columns as any} 
        isLoading={loading} 
        onRowClick={(b) => window.location.href = `/admin/banners/${b.id}`}
      />
    </div>
  );
}
