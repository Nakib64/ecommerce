"use client";

import React, { useState, useEffect } from 'react';
import AdminTable from '@/components/admin/AdminTable';
import { getFaqs } from '@/lib/api';
import { FAQ } from '@/types';
import { Plus, Search, MessageCircleQuestion, Edit, Trash2, CheckCircle2, XCircle } from 'lucide-react';
import Link from 'next/link';

export default function AdminFaqsPage() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchFaqs();
  }, []);

  const fetchFaqs = async () => {
    setLoading(true);
    try {
      const data = await getFaqs();
      setFaqs(data);
    } catch (error) {
      console.error('Failed to fetch FAQs:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredFaqs = faqs.filter(f => 
    f.question.toLowerCase().includes(search.toLowerCase()) || 
    f.answer.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      header: 'Question',
      accessor: (f: FAQ) => (
        <div className="flex items-center gap-3 max-w-sm">
          <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 flex-shrink-0 border border-indigo-100">
            <MessageCircleQuestion size={16} />
          </div>
          <span className="text-[13px] font-bold text-gray-900 leading-tight line-clamp-2">{f.question}</span>
        </div>
      )
    },
    {
      header: 'Answer Snapshot',
      accessor: (f: FAQ) => (
        <span className="text-[12px] text-gray-500 font-medium line-clamp-1 italic">{f.answer}</span>
      )
    },
    {
       header: 'Status',
       accessor: (f: FAQ) => (
         <div className="flex items-center gap-1.5">
           {f.is_active ? (
             <span className="px-2 py-0.5 bg-green-50 text-green-600 rounded text-[9px] font-black uppercase tracking-widest border border-green-100">Live</span>
           ) : (
             <span className="px-2 py-0.5 bg-gray-50 text-gray-400 rounded text-[9px] font-black uppercase tracking-widest border border-gray-100">Hidden</span>
           )}
         </div>
       )
    },
    {
      header: 'Actions',
      className: 'text-right',
      accessor: (f: FAQ) => (
        <div className="flex items-center justify-end gap-2 pr-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            className="p-1.5 hover:bg-indigo-50 hover:text-indigo-600 rounded-md transition-colors text-gray-400"
          >
            <Edit size={14} />
          </button>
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
        <div className="relative group w-full md:w-80">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-black transition-colors">
            <Search size={15} />
          </div>
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search FAQs..." 
            className="h-10 w-full bg-white border border-gray-100 rounded-lg px-9 text-[12px] focus:outline-none focus:ring-1 focus:ring-indigo-500/20 focus:bg-white focus:border-indigo-500/30 transition-all shadow-xs"
          />
        </div>
        <button 
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
        >
          <Plus size={16} /> New FAQ
        </button>
      </div>

      <AdminTable 
        data={filteredFaqs} 
        columns={columns as any} 
        isLoading={loading} 
        onRowClick={(f) => alert(`Editing: ${f.question}`)}
      />
    </div>
  );
}
