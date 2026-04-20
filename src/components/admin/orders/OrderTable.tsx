"use client";

import React from 'react';
import { ChevronLeft, ChevronRight, Package, Loader2, Edit3, ExternalLink } from 'lucide-react';
import StatusBadge from './StatusBadge';

interface OrderTableProps {
  orders: any[];
  total: number;
  page: number;
  totalPages: number;
  loading: boolean;
  selectedIds: number[];
  onSelectAll: (checked: boolean) => void;
  onSelectOne: (id: number, checked: boolean) => void;
  onPageChange: (page: number) => void;
  onEdit: (order: any) => void;
  getPaginationRange: () => number[];
}

export default function OrderTable({
  orders,
  total,
  page,
  totalPages,
  loading,
  selectedIds,
  onSelectAll,
  onSelectOne,
  onPageChange,
  onEdit,
  getPaginationRange
}: OrderTableProps) {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 flex flex-col pt-8">
      {/* Table Header Controls */}
      <div className="px-8 pb-6 flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-gray-50">
        <h2 className="text-[18px] font-bold text-gray-900">Product Summery</h2>
        
        <div className="flex flex-wrap items-center gap-6">
        

          

          <div className="flex items-center gap-1.5 ml-4">
            <button 
              disabled={page === 1}
              onClick={() => onPageChange(page - 1)}
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-transparent text-gray-400 hover:text-gray-900 transition-colors disabled:opacity-30"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex items-center gap-1 text-[13px] font-medium">
              {getPaginationRange().map(p => (
                <button 
                  key={p} 
                  onClick={() => onPageChange(p)}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                    page === p ? 'bg-[#3d5af1] text-white shadow-lg' : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <button 
              disabled={page >= totalPages}
              onClick={() => onPageChange(page + 1)}
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-transparent text-gray-400 hover:text-gray-900 transition-colors disabled:opacity-30"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto min-h-[500px]">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-50">
              <th className="px-8 py-5 w-10">
                 <input 
                    type="checkbox" 
                    onChange={(e) => onSelectAll(e.target.checked)}
                    checked={selectedIds.length === orders.length && orders.length > 0}
                    className="w-4 h-4 rounded border-gray-300 text-[#3d5af1] focus:ring-[#3d5af1] translate-y-[1px]" 
                 />
              </th>
              <th className="px-6 py-5 text-[11px] font-black uppercase tracking-widest text-gray-400">Order ID</th>
              <th className="px-6 py-5 text-[11px] font-black uppercase tracking-widest text-gray-400">Products</th>
              <th className="px-6 py-5 text-[11px] font-black uppercase tracking-widest text-gray-400">Date</th>
              <th className="px-6 py-5 text-[11px] font-black uppercase tracking-widest text-gray-400">Status</th>
              <th className="px-6 py-5 text-[11px] font-black uppercase tracking-widest text-gray-400">Customer</th>
              <th className="px-6 py-5 text-[11px] font-black uppercase tracking-widest text-gray-400 text-right">Bill Total</th>
              <th className="px-6 py-5 text-[11px] font-black uppercase tracking-widest text-gray-400 text-center">Tracking</th>
              <th className="px-6 py-5 text-[11px] font-black uppercase tracking-widest text-gray-400 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading ? (
              <tr>
                 <td colSpan={9} className="py-40 text-center pointer-events-none">
                   <Loader2 size={32} className="animate-spin text-gray-200 mx-auto" />
                 </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                 <td colSpan={9} className="py-40 text-center text-gray-300 font-bold uppercase tracking-widest text-xs">
                   No Records Sync Available
                 </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id} className="group hover:bg-gray-50/50 transition-colors">
                  <td className="px-8 py-5">
                     <input 
                        type="checkbox" 
                        checked={selectedIds.includes(order.id)}
                        onChange={(e) => onSelectOne(order.id, e.target.checked)}
                        className="w-4 h-4 rounded border-gray-300 text-[#3d5af1] focus:ring-[#3d5af1] translate-y-[1px]" 
                     />
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-[13px] font-bold text-gray-800 tracking-tight">#{order.id}</span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-1.5">
                      <Package size={14} className="text-gray-300" />
                      <span className="text-[13px] font-medium text-gray-500">{order.items?.length || 0} items</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-[13px] font-medium text-gray-500">
                    {new Date(order.created_at).toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' })}
                  </td>
                  <td className="px-6 py-5 text-center sm:text-left">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-6 py-5">
                     <div className="flex flex-col">
                       <span className="text-[14px] font-bold text-gray-800">{order.user?.full_name || 'Guest User'}</span>
                       <span className="text-[11px] text-gray-400 font-medium lowercase tracking-tight">{order.user?.email || 'N/A'}</span>
                     </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                     <span className="text-[14px] font-black text-gray-900 tracking-tighter">₹{Number(order.total_amount).toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-5 text-center">
                     {order.tracking_id ? (
                       <span className="text-[11px] font-mono font-bold bg-gray-50 text-gray-400 px-2 py-0.5 rounded border border-gray-100">{order.tracking_id}</span>
                     ) : (
                       <span className="text-[11px] font-bold text-gray-200">Pending Label</span>
                     )}
                  </td>
                  <td className="px-6 py-5 text-right">
                     <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => onEdit(order)}
                        className="p-2 text-gray-300 hover:text-[#3d5af1] hover:bg-blue-50 rounded-lg transition-all"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button 
                        onClick={() => window.open(`/admin/orders/${order.id}`, '_blank')}
                        className="p-2 text-gray-300 hover:text-black hover:bg-gray-100 rounded-lg transition-all"
                      >
                        <ExternalLink size={16} />
                      </button>
                     </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
