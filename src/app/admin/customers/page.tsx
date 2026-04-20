"use client";

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getAdminUsers } from '@/lib/api';
import AdminTable from '@/components/admin/AdminTable';
import { User } from '@/types';
import { Mail, Calendar, Shield, User as UserIcon } from 'lucide-react';

export default function CustomersPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin-users'],
    queryFn: () => getAdminUsers(1, 100),
  });

  const columns = [
    {
      header: 'Customer',
      accessor: (user: User) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <UserIcon size={14} />
          </div>
          <div>
            <div className="font-bold text-gray-900">{user.full_name || 'Anonymous'}</div>
            <div className="text-[11px] text-gray-400 font-medium">ID: #{user.id}</div>
          </div>
        </div>
      ),
    },
    {
      header: 'Email',
      accessor: (user: User) => (
        <div className="flex items-center gap-2 text-gray-500">
          <Mail size={14} />
          <span>{user.email}</span>
        </div>
      ),
    },
    {
      header: 'Role',
      accessor: (user: User) => (
        <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
          user.role === 'ADMIN' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
        }`}>
          <Shield size={10} />
          {user.role}
        </div>
      ),
    },
    {
      header: 'Joined Date',
      accessor: (user: User) => (
        <div className="flex items-center gap-2 text-gray-400">
          <Calendar size={14} />
          <span>{new Date(user.created_at).toLocaleDateString()}</span>
        </div>
      ),
    },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-black tracking-tighter text-gray-900 uppercase italic">
          Customer <span className="text-indigo-600">Directory</span>
        </h1>
        <p className="text-gray-500 text-sm font-medium">
          Manage and view all registered users and their activity.
        </p>
      </div>

      <AdminTable 
        data={data || []} 
        columns={columns} 
        isLoading={isLoading} 
      />
    </div>
  );
}
