"use client";

import React, { useState } from 'react';
import { X, Loader2 } from 'lucide-react';

interface OrderDrawerProps {
  order: any;
  onClose: () => void;
  onUpdate: (id: number, status: string, tracking?: string) => Promise<void>;
  statusOptions: { label: string; value: string }[];
}

export default function OrderDrawer({ order, onClose, onUpdate, statusOptions }: OrderDrawerProps) {
  const [status, setStatus] = useState(order.status);
  const [tracking, setTracking] = useState(order.tracking_id || '');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    await onUpdate(order.id, status, tracking || undefined);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/20" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white h-full shadow-xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-6 border-b flex items-center justify-between">
          <h2 className="text-[16px] font-bold">Manage Order #{order.id}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X size={18} /></button>
        </div>
        
        <div className="p-6 space-y-6 flex-1 overflow-y-auto">
          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Information</h3>
            <div className="p-4 bg-gray-50 rounded-xl space-y-2">
              <p className="text-sm">
                <span className="text-gray-400 font-medium">Customer:</span>{' '}
                <span className="font-bold">{order.user?.full_name}</span>
              </p>
              <p className="text-sm">
                <span className="text-gray-400 font-medium">Total:</span>{' '}
                <span className="font-bold">₹{Number(order.total_amount).toLocaleString()}</span>
              </p>
              <p className="text-sm">
                <span className="text-gray-400 font-medium">Date:</span>{' '}
                <span className="font-bold">{new Date(order.created_at).toLocaleString()}</span>
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Update Status</h3>
            <select 
              value={status}
              onChange={e => setStatus(e.target.value)}
              className="w-full h-12 px-4 border rounded-xl outline-none focus:border-blue-500 bg-gray-50/50"
            >
              {statusOptions.filter(o => o.value !== 'ALL').map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Tracking ID</h3>
            <input 
              type="text"
              value={tracking}
              onChange={e => setTracking(e.target.value)}
              placeholder="Enter tracking number"
              className="w-full h-12 px-4 border rounded-xl outline-none focus:border-blue-500 bg-gray-50/50"
            />
          </div>
        </div>

        <div className="p-6 border-t bg-white">
          <button 
            onClick={handleSave}
            disabled={loading}
            className="w-full py-4 bg-[#3d5af1] text-white rounded-xl font-bold hover:shadow-lg shadow-blue-500/20 disabled:opacity-50 flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
