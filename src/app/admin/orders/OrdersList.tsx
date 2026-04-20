"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { getAdminOrders, updateAdminOrderStatus } from '@/lib/api/admin';
import { useSearchParams } from 'next/navigation';
import { toast } from 'sonner';

import OrderFilter from '@/components/admin/orders/OrderFilter';
import OrderTable from '@/components/admin/orders/OrderTable';
import OrderDrawer from '@/components/admin/orders/OrderDrawer';
import { STATUS_OPTIONS } from '@/components/admin/orders/constants';

export default function OrdersList() {
  const searchParams = useSearchParams();
  const [orders, setOrders] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState(searchParams.get('status') || 'ALL');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [editingOrder, setEditingOrder] = useState<any | null>(null);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAdminOrders({
        page,
        limit: 10,
        ...(status !== 'ALL' && { status }),
        ...(search && { search })
      });
      setOrders(data.items || []);
      setTotal(data.total || 0);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  }, [page, status, search]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleUpdate = async (id: number, s: string, t?: string) => {
    try {
      await updateAdminOrderStatus(id, s, t);
      toast.success("Order updated");
      setEditingOrder(null);
      fetchOrders();
    } catch (err) {
      toast.error("Update failed");
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) setSelectedIds(orders.map(o => o.id));
    else setSelectedIds([]);
  };

  const handleSelectOne = (id: number, checked: boolean) => {
    if (checked) setSelectedIds(prev => [...prev, id]);
    else setSelectedIds(prev => prev.filter(i => i !== id));
  };

  const totalPages = Math.ceil(total / 10);

  const getPageTitle = () => {
    if (status === 'ALL') return 'Orders';
    const label = STATUS_OPTIONS.find(o => o.value === status)?.label || status;
    return `${label} Orders`;
  };

  const getPaginationRange = () => {
    const range: number[] = [];
    let start = Math.max(1, page - 2);
    let end = Math.min(totalPages, start + 4);
    if (end - start < 4) {
      start = Math.max(1, end - 4);
    }
    for (let i = start; i <= end; i++) {
      range.push(i);
    }
    return range;
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700 max-w-[1500px] mx-auto pb-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">{getPageTitle().toUpperCase()}</h1>
      </div>

      <OrderFilter 
        search={search} 
        onSearchChange={val => { setSearch(val); setPage(1); }} 
        onFetch={fetchOrders} 
      />

      <OrderTable 
        orders={orders}
        total={total}
        page={page}
        totalPages={totalPages}
        loading={loading}
        selectedIds={selectedIds}
        onSelectAll={handleSelectAll}
        onSelectOne={handleSelectOne}
        onPageChange={setPage}
        onEdit={setEditingOrder}
        getPaginationRange={getPaginationRange}
      />

      {editingOrder && (
        <OrderDrawer 
          order={editingOrder} 
          onClose={() => setEditingOrder(null)} 
          onUpdate={handleUpdate}
          statusOptions={STATUS_OPTIONS}
        />
      )}
    </div>
  );
}
