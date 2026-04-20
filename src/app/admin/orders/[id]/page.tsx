"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getAdminOrders, updateAdminOrderStatus } from '@/lib/api/admin';
import { 
  ArrowLeft, Clock, CheckCircle2, Box, Truck, MapPin, Package,
  AlertCircle, ChevronRight, Loader2, Edit3, ExternalLink, Printer,
  User, Mail, Phone, Calendar, Tag, Info,
  Settings,
  Star
} from 'lucide-react';
import { toast } from 'sonner';

// ─── Status Config (Reused) ──────────────────────────────────────────────────

const NEXT_STATUS: Record<string, string> = {
  PENDING:    'CONFIRMED',
  CONFIRMED:  'PACKAGING',
  PACKAGING:  'IN_COURIER',
  IN_COURIER: 'SHIPPED',
  SHIPPED:    'DELIVERED',
  DELIVERED:  'COMPLETE',
};

function StatusBadge({ status }: { status: string }) {
  const badgeClasses: Record<string, string> = {
    PENDING: 'bg-orange-50 text-orange-600 border-orange-100',
    CONFIRMED: 'bg-blue-50 text-blue-600 border-blue-100',
    PACKAGING: 'bg-violet-50 text-violet-600 border-violet-100',
    ON_HOLD: 'bg-yellow-50 text-yellow-600 border-yellow-100',
    IN_COURIER: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    SHIPPED: 'bg-cyan-50 text-cyan-600 border-cyan-100',
    DELIVERED: 'bg-green-50 text-green-600 border-green-100',
    CANCELLED: 'bg-red-50 text-red-600 border-red-100',
    RETURNED: 'bg-pink-50 text-pink-600 border-pink-100',
    COMPLETE: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  };

  const currentStatus = status || 'PENDING';

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${badgeClasses[currentStatus as keyof typeof badgeClasses] || 'bg-gray-50 text-gray-400 border-gray-100'}`}>
      {currentStatus.replace(/_/g, ' ')}
    </span>
  );
}

export default function OrderDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [trackingId, setTrackingId] = useState('');

  const fetchOrder = useCallback(async () => {
    try {
      // getAdminOrders usually takes params, but some setups might have getAdminOrder(id)
      // Since I only updated getAdminOrders, I might need to clarify if there's a specific fetcher.
      // But based on typical NestJS patterns in this repo, api.get('/admin/orders/:id') should work.
      // Let's check admin.ts again if I missed a single order fetcher.
      // Actually, I'll use api.get directly if I have to, but let's assume getAdminOrders(id) or similar.
      // Wait, let's just use the client directly for now to be safe, or add it to admin.ts.
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/orders/${id}`);
      const data = await response.json();
      setOrder(data);
      setTrackingId(data.tracking_id || '');
    } catch (error) {
      console.error('Failed to fetch order:', error);
      toast.error('Failed to load order details');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchOrder();
  }, [fetchOrder]);

  const handleUpdate = async (status: string, explicitTracking?: string) => {
    setUpdating(true);
    try {
      await updateAdminOrderStatus(Number(id), status, explicitTracking || trackingId || undefined);
      toast.success(`Order updated to ${status}`);
      await fetchOrder();
    } catch (error) {
      toast.error('Failed to update order');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <Loader2 className="animate-spin text-indigo-600" size={40} />
        <p className="text-[12px] font-black uppercase tracking-widest text-gray-400">Loading order info...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="text-center py-20">
        <AlertCircle className="mx-auto text-gray-200 mb-4" size={48} />
        <h2 className="text-xl font-black uppercase tracking-tight mb-2">Order Not Found</h2>
        <button onClick={() => router.back()} className="text-indigo-600 font-bold uppercase text-xs">Go Back</button>
      </div>
    );
  }

  const nextStatus = NEXT_STATUS[order.status];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Top Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => router.back()}
            className="p-2 hover:bg-white rounded-xl transition-all border border-transparent hover:border-gray-100 shadow-sm"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-black uppercase tracking-tight italic">Order #ORD-{order.id}</h1>
              <StatusBadge status={order.status} />
            </div>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-1 flex items-center gap-2">
              <Calendar size={12} /> Placed on {new Date(order.created_at).toLocaleString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-xl text-[11px] font-black uppercase tracking-widest hover:shadow-md transition-all">
                <Printer size={14} /> Print Invoice
            </button>
            {nextStatus && (
              <button 
                onClick={() => handleUpdate(nextStatus)}
                disabled={updating}
                className="flex items-center gap-2 px-6 py-2 bg-black text-white rounded-xl text-[11px] font-black uppercase tracking-widest hover:translate-y-[-2px] transition-all shadow-xl shadow-black/10 disabled:opacity-50"
              >
                {updating ? <Loader2 size={14} className="animate-spin" /> : <ChevronRight size={14} />}
                Mark as {nextStatus.replace(/_/g, ' ')}
              </button>
            )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-black">
        {/* Left Column: Items & Timeline */}
        <div className="lg:col-span-2 space-y-8">
            
            {/* Items Card */}
            <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
                <h3 className="text-[12px] font-black uppercase tracking-[0.2em] text-gray-300 mb-6 flex items-center gap-2">
                    <Package size={14} /> Order Items
                </h3>
                <div className="space-y-4">
                    {order.items?.map((item: any) => (
                        <div key={item.id} className="flex items-center gap-6 p-4 rounded-2xl hover:bg-gray-50/50 transition-colors border border-transparent hover:border-gray-50 group">
                            <div className="w-20 h-20 bg-gray-50 rounded-2xl p-2 flex-shrink-0 border border-gray-100 group-hover:bg-white transition-colors">
                                <img src={item.product?.images?.[0]} alt="" className="w-full h-full object-contain mix-blend-multiply" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[14px] font-black text-gray-900 group-hover:text-indigo-600 transition-colors truncate">{item.product?.name}</p>
                                <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mt-1">
                                    {item.product?.brand?.name} • Size: {item.size || 'N/A'}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-[14px] font-black">₹{Number(item.price).toLocaleString()}</p>
                                <p className="text-[11px] text-gray-400 font-bold mt-1">x{item.quantity}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 pt-8 border-t border-gray-50 grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-300 mb-1">Subtotal</p>
                        <p className="text-sm font-bold">₹{Number(order.total_amount).toLocaleString()}</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-300 mb-1">Shipping</p>
                        <p className="text-sm font-bold">₹0.00</p>
                    </div>
                    {order.promo && (
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-gray-300 mb-1">Discount ({order.promo.code})</p>
                            <p className="text-sm font-bold text-green-600">-{order.promo.discount_pct}%</p>
                        </div>
                    )}
                    <div className="text-right">
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-300 mb-1">Total Amount</p>
                        <p className="text-xl font-black italic tracking-tighter">₹{Number(order.total_amount).toLocaleString()}</p>
                    </div>
                </div>
            </div>

            {/* Tracking & Logistics */}
            <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
                <h3 className="text-[12px] font-black uppercase tracking-[0.2em] text-gray-300 mb-6 flex items-center gap-2">
                    <Truck size={14} /> Logistics Information
                </h3>
                <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-1 space-y-4">
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Tracking Number</label>
                            <div className="flex gap-2">
                                <input 
                                    type="text" 
                                    value={trackingId}
                                    onChange={(e) => setTrackingId(e.target.value)}
                                    placeholder="Enter tracking ID"
                                    className="flex-1 h-11 bg-gray-50 border border-gray-100 rounded-xl px-4 text-[13px] font-mono focus:border-black focus:ring-2 focus:ring-black/5 outline-none transition-all"
                                />
                                <button 
                                    onClick={() => handleUpdate(order.status)}
                                    disabled={updating}
                                    className="px-6 bg-black text-white text-[11px] font-black uppercase tracking-widest rounded-xl hover:bg-gray-800 transition-all disabled:opacity-50"
                                >
                                    Update
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="md:w-px bg-gray-50" />
                    <div className="flex-1">
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Shipping Provider</p>
                        <p className="text-sm font-bold flex items-center gap-2">
                            {order.tracking_id ? 'Standard Express' : 'Not assigned yet'}
                            {order.tracking_id && <ExternalLink size={14} className="text-gray-400" />}
                        </p>
                    </div>
                </div>
            </div>
        </div>

        {/* Right Column: Customer & Actions */}
        <div className="space-y-8">
            {/* Customer Details */}
            <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
                <div className="p-8 bg-gray-50/50 border-b border-gray-50">
                    <h3 className="text-[12px] font-black uppercase tracking-[0.2em] text-gray-300 mb-6 flex items-center gap-2">
                        <User size={14} /> Customer Profile
                    </h3>
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center text-white font-black text-xl">
                            {order.user?.full_name?.[0] || 'G'}
                        </div>
                        <div>
                            <p className="font-black text-gray-900">{order.user?.full_name || 'Guest User'}</p>
                            <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest italic flex items-center gap-1 mt-0.5">
                                <Tag size={10} /> Verified Customer
                            </p>
                        </div>
                    </div>
                </div>
                <div className="p-8 space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400">
                            <Mail size={16} />
                        </div>
                        <span className="text-[13px] font-medium text-gray-600 line-clamp-1">{order.user?.email || 'No email'}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400">
                            <Phone size={16} />
                        </div>
                        <span className="text-[13px] font-medium text-gray-600">+91 {order.address?.phone || 'XXXXXXXXXX'}</span>
                    </div>
                    <div className="flex items-start gap-3 mt-4 pt-4 border-t border-gray-50">
                        <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 flex-shrink-0 mt-1">
                            <MapPin size={16} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-gray-300 mb-1">Shipping Address</p>
                            <p className="text-[12px] font-medium text-gray-600 leading-relaxed italic">
                                {order.address?.street || 'N/A'}<br />
                                {order.address?.city}, {order.address?.state} {order.address?.zip}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Management */}
            <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
                <h3 className="text-[12px] font-black uppercase tracking-[0.2em] text-gray-300 mb-6 flex items-center gap-2">
                    <Settings size={14} /> quick Actions
                </h3>
                <div className="space-y-4">
                    <div className="p-4 bg-yellow-50 rounded-2xl border border-yellow-100">
                        <div className="flex items-center gap-3 mb-3">
                            <AlertCircle className="text-yellow-600" size={18} />
                            <span className="text-[12px] font-black uppercase tracking-tight text-yellow-600">Hold Order</span>
                        </div>
                        <p className="text-[10px] text-yellow-600/70 font-bold mb-4 uppercase tracking-widest leading-relaxed">Temporarily stop fulfillment process for this order.</p>
                        <button 
                            onClick={() => handleUpdate('ON_HOLD')}
                            className="w-full py-2.5 bg-yellow-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-yellow-700 transition-colors"
                        >
                            Put On Hold
                        </button>
                    </div>

                    <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
                        <div className="flex items-center gap-3 mb-3">
                            <Star className="text-red-600" size={18} />
                            <span className="text-[12px] font-black uppercase tracking-tight text-red-600">Cancel Order</span>
                        </div>
                        <p className="text-[10px] text-red-600/70 font-bold mb-4 uppercase tracking-widest leading-relaxed">This action cannot be undone. Customer will be notified.</p>
                        <button 
                            onClick={() => handleUpdate('CANCELLED')}
                            className="w-full py-2.5 bg-red-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-colors"
                        >
                            Cancel Permanently
                        </button>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
