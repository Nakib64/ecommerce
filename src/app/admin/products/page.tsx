"use client";

import React, { useState, useEffect } from 'react';
import AdminTable from '@/components/admin/AdminTable';
import { getAdminProducts, deleteAdminProduct } from '@/lib/api/admin';
import { Product } from '@/types';
import { Plus, Search, Edit, Trash2, ExternalLink, Package, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const totalPages = Math.ceil(total / 10);

  // Debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    }, 400);
    return () => clearTimeout(timer);
  }, [search, page]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const data: any = await getAdminProducts({ 
        search, 
        page, 
        limit: 10 
      });
      setProducts(data.items || []);
      setTotal(data.total || 0);
    } catch (error) {
      console.error('Failed to fetch products:', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteAdminProduct(id);
        setProducts(prev => prev.filter(p => p.id !== id));
        setTotal(prev => prev - 1);
        toast.success("Product deleted successfully");
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  const getPaginationRange = () => {
    const range: number[] = [];
    let start = Math.max(1, page - 2);
    let end = Math.min(totalPages, start + 4);
    if (end - start < 4) start = Math.max(1, end - 4);
    for (let i = start; i <= end; i++) range.push(i);
    return range;
  };

  const columns = [
    {
      header: 'Product Info',
      accessor: (p: Product) => (
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gray-50 overflow-hidden flex-shrink-0 border border-gray-100 shadow-sm">
            {p.images[0] ? (
              <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-300">
                <Package size={20} />
              </div>
            )}
          </div>
          <div className="flex flex-col">
            <span className="text-[14px] font-bold text-gray-900 mb-0.5">{p.name}</span>
            <span className="text-[11px] font-medium text-gray-400 font-mono">#{p.id} • {p.slug}</span>
          </div>
        </div>
      )
    },
    {
      header: 'Pricing',
      accessor: (p: Product) => (
        <div className="flex flex-col">
          <span className="text-[14px] font-bold text-gray-900 tracking-tight">₹{p.price.toLocaleString()}</span>
          {p.original_price && (
            <span className="text-[11px] text-gray-400 line-through font-medium">₹{p.original_price.toLocaleString()}</span>
          )}
        </div>
      )
    },
    {
      header: 'Inventory',
      accessor: (p: Product) => (
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${p.stock_quantity > 10 ? 'bg-green-500' : p.stock_quantity > 0 ? 'bg-orange-500' : 'bg-red-500'}`}></div>
            <span className={`text-[13px] font-bold ${p.stock_quantity > 0 ? 'text-gray-700' : 'text-red-500'}`}>
              {p.stock_quantity > 0 ? `${p.stock_quantity} in stock` : 'Out of Stock'}
            </span>
          </div>
          <div className="flex gap-1.5">
            {p.is_featured && (
               <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-[9px] font-black uppercase tracking-widest border border-blue-100/50">Featured</span>
            )}
            {p.is_sale && (
               <span className="px-2 py-0.5 bg-red-50 text-red-600 rounded text-[9px] font-black uppercase tracking-widest border border-red-100/50">Sale</span>
            )}
          </div>
        </div>
      )
    },
    {
      header: 'Actions',
      className: 'text-right',
      accessor: (p: Product) => (
        <div className="flex items-center justify-end gap-2 pr-2">
          <Link 
            href={`/admin/products/${p.id}`}
            className="p-2.5 bg-gray-50 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all shadow-sm"
          >
            <Edit size={16} />
          </Link>
          <button 
            onClick={(e) => { e.stopPropagation(); handleDelete(p.id); }}
            className="p-2.5 bg-gray-50 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all shadow-sm"
          >
            <Trash2 size={16} />
          </button>
          <Link 
            href={`/product/${p.slug}`}
            target="_blank"
            className="p-2.5 bg-gray-50 text-gray-400 hover:text-black hover:bg-gray-100 rounded-xl transition-all shadow-sm"
          >
            <ExternalLink size={16} />
          </Link>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-[1400px] mx-auto">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 uppercase">Products</h1>
        <Link 
          href="/admin/products/new"
          className="flex items-center gap-2 px-8 py-3 bg-[#3d5af1] text-white text-[13px] font-black uppercase tracking-widest rounded-xl hover:translate-y-[-2px] transition-all shadow-xl shadow-blue-500/20 active:scale-95"
        >
          <Plus size={18} strokeWidth={3} /> Add Product
        </Link>
      </div>

      {/* Filter Card */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-6">
        <div className="relative group flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#3d5af1] transition-colors" size={18} />
          <input 
            type="text" 
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search products by name or slug..." 
            className="h-12 w-full bg-gray-50/50 border border-gray-100 rounded-xl px-12 text-[14px] outline-none focus:bg-white focus:border-[#3d5af1] focus:ring-4 focus:ring-blue-500/5 transition-all"
          />
        </div>
        
        {/* Pagination at top right of content area */}
        <div className="flex items-center gap-1.5 ml-auto">
          <button 
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-transparent text-gray-400 hover:text-gray-900 transition-colors disabled:opacity-30"
          >
            <ChevronLeft size={18} />
          </button>
          
          <div className="flex items-center gap-1">
            {getPaginationRange().map(p => (
              <button 
                key={p} 
                onClick={() => setPage(p)}
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-[13px] font-bold transition-all ${
                  page === p ? 'bg-[#3d5af1] text-white shadow-lg shadow-blue-500/20' : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50 border border-transparent'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <button 
            disabled={page >= totalPages}
            onClick={() => setPage(p => p + 1)}
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-transparent text-gray-400 hover:text-gray-900 transition-colors disabled:opacity-30"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Main Table Container */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <AdminTable 
          data={products} 
          columns={columns as any} 
          isLoading={loading} 
          onRowClick={(p) => window.location.href = `/admin/products/${p.id}`}
        />
      </div>
    </div>
  );
}
