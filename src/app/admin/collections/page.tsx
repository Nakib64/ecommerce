"use client";

import React, { useState, useEffect } from 'react';
import AdminTable from '@/components/admin/AdminTable';
import { getAdminCollections } from '@/lib/api';
import { Collection } from '@/types';
import { Plus, Search, Layers, Edit, Trash2, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function AdminCollectionsPage() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchCollections();
  }, []);

  const fetchCollections = async () => {
    setLoading(true);
    try {
      const data = await getAdminCollections();
      setCollections(data);
    } catch (error) {
      console.error('Failed to fetch collections:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCollections = collections.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.slug.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      header: 'Collection',
      accessor: (c: Collection) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0 border border-gray-100">
            {c.image_url ? (
              <img src={c.image_url} alt={c.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <Layers size={16} />
              </div>
            )}
          </div>
          <div className="flex flex-col">
            <span className="text-[13px] font-bold text-gray-900 leading-none mb-1">{c.name}</span>
            <span className="text-[10px] font-medium text-gray-400 uppercase tracking-tighter">{c.slug}</span>
          </div>
        </div>
      )
    },
    {
      header: 'Products Count',
      accessor: (c: Collection) => (
        <span className="text-[13px] font-bold text-gray-700">
          {c.products?.length || 0} Products
        </span>
      )
    },
    {
      header: 'Actions',
      className: 'text-right',
      accessor: (c: Collection) => (
        <div className="flex items-center justify-end gap-2 pr-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <Link 
            href={`/admin/collections/${c.id}`}
            className="p-1.5 hover:bg-indigo-50 hover:text-indigo-600 rounded-md transition-colors text-gray-400"
          >
            <Edit size={14} />
          </Link>
          <button 
            className="p-1.5 hover:bg-red-50 hover:text-red-600 rounded-md transition-colors text-gray-400"
          >
            <Trash2 size={14} />
          </button>
          <Link 
            href={`/collections/${c.slug}`}
            target="_blank"
            className="p-1.5 hover:bg-gray-100 hover:text-black rounded-md transition-colors text-gray-400"
          >
            <ExternalLink size={14} />
          </Link>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="relative group w-full md:w-80">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-black transition-colors">
            <Search size={15} />
          </div>
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search collections..." 
            className="h-10 w-full bg-white border border-gray-100 rounded-lg px-9 text-[12px] focus:outline-none focus:ring-1 focus:ring-indigo-500/20 focus:bg-white focus:border-indigo-500/30 transition-all shadow-xs"
          />
        </div>
        <Link 
          href="/admin/collections/new"
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
        >
          <Plus size={16} /> Create Collection
        </Link>
      </div>

      <AdminTable 
        data={filteredCollections} 
        columns={columns as any} 
        isLoading={loading} 
        onRowClick={(c) => window.location.href = `/admin/collections/${c.id}`}
      />
    </div>
  );
}
