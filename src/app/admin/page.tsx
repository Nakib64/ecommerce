"use client";

import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { getAdminAnalyticsSummary } from '@/lib/api';
import AdminTable from '@/components/admin/AdminTable';
import Link from 'next/link';

const StatCard = ({ title, value, change, isPositive, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group relative overflow-hidden">
    <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 opacity-5 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12 ${color.split(' ')[0]}`}>
      <Icon size={96} strokeWidth={1} />
    </div>
    <div className="flex items-center justify-between mb-4">
      <div className={`p-2.5 rounded-lg ${color} bg-opacity-10 shadow-sm`}>
        <Icon size={18} strokeWidth={2.5} />
      </div>
      <div className={`flex items-center gap-0.5 text-[10px] font-black px-1.5 py-0.5 rounded-full ${
        isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
      }`}>
        {isPositive ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
        {change}
      </div>
    </div>
    <div className="flex flex-col">
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{title}</span>
      <h3 className="text-2xl font-black text-gray-900 leading-none">{value}</h3>
    </div>
  </div>
);

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      // Mocking for development as the real API might not be fully operational yet
      setTimeout(() => {
        setStats({
          revenue: '₹12,45,900',
          orders: '1,248',
          customers: '856',
          conversion: '3.2%',
          recentOrders: [
            { id: '#ORD-7231', customer: 'John Doe', status: 'Processing', total: '₹22,499', date: '2 mins ago' },
            { id: '#ORD-7230', customer: 'Sarah Smith', status: 'Shipped', total: '₹18,999', date: '15 mins ago' },
            { id: '#ORD-7229', customer: 'Rahul K.', status: 'Delivered', total: '₹12,500', date: '1 hour ago' },
            { id: '#ORD-7228', customer: 'Anita P.', status: 'Pending', total: '₹29,999', date: '3 hours ago' },
          ]
        });
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
      setLoading(false);
    }
  };

  const orderColumns = [
    {
      header: 'Order ID',
      accessor: (o: any) => <span className="font-bold text-gray-900">{o.id}</span>
    },
    {
      header: 'Customer',
      accessor: 'customer'
    },
    {
      header: 'Status',
      accessor: (o: any) => (
        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${
          o.status === 'Delivered' ? 'bg-green-50 text-green-600 border-green-100' :
          o.status === 'Processing' ? 'bg-blue-50 text-blue-600 border-blue-100' :
          o.status === 'Shipped' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' :
          'bg-orange-50 text-orange-600 border-orange-100'
        }`}>
          {o.status}
        </span>
      )
    },
    {
      header: 'Total',
      accessor: (o: any) => <span className="font-bold text-gray-900">{o.total}</span>
    },
    {
      header: 'Date',
      accessor: (o: any) => <span className="text-[11px] text-gray-400 font-medium italic">{o.date}</span>
    }
  ];

  if (loading) return (
    <div className="space-y-8 animate-pulse">
      <div className="h-10 bg-gray-100 rounded-lg w-1/4"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map(i => <div key={i} className="h-32 bg-gray-100 rounded-xl"></div>)}
      </div>
      <div className="h-64 bg-gray-100 rounded-xl"></div>
    </div>
  );

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex flex-col">
          <h2 className="text-2xl font-black text-gray-900 tracking-tight">Analytics Overview</h2>
          <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">Real-time store performance data</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-lg text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-gray-50 transition-all shadow-xs">
            <Clock size={14} /> Last 7 Days
          </button>
          <button className="px-5 py-2.5 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-indigo-600 transition-all shadow-lg shadow-black/10">
            Export Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Revenue" 
          value={stats.revenue} 
          change="+12.5%" 
          isPositive={true} 
          icon={CreditCard} 
          color="text-indigo-600 bg-indigo-100" 
        />
        <StatCard 
          title="Orders" 
          value={stats.orders} 
          change="+18.2%" 
          isPositive={true} 
          icon={ShoppingBag} 
          color="text-emerald-600 bg-emerald-100" 
        />
        <StatCard 
          title="Customers" 
          value={stats.customers} 
          change="-2.4%" 
          isPositive={false} 
          icon={Users} 
          color="text-amber-600 bg-amber-100" 
        />
        <StatCard 
          title="Conversion" 
          value={stats.conversion} 
          change="+0.8%" 
          isPositive={true} 
          icon={TrendingUp} 
          color="text-violet-600 bg-violet-100" 
        />
      </div>

      {/* Recent Orders Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-6 bg-indigo-600 rounded-full"></div>
            <h3 className="text-[16px] font-black text-gray-900 tracking-tight">Recent Orders</h3>
          </div>
          <Link 
            href="/admin/orders" 
            className="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-indigo-600 transition-colors flex items-center gap-1.5"
          >
            View Full Report <ChevronRight size={12} />
          </Link>
        </div>
        <AdminTable data={stats.recentOrders} columns={orderColumns as any} onRowClick={(o) => window.location.href = `/admin/orders/${String(o.id).replace('#', '')}`} />
      </div>

      {/* Performance Info Component */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#1a1c23] rounded-2xl p-8 text-white relative overflow-hidden group shadow-xl">
          <div className="absolute top-0 right-0 p-12 opacity-5 transition-transform duration-700 group-hover:scale-110">
             <TrendingUp size={200} strokeWidth={1} />
          </div>
          <div className="relative z-10 space-y-8">
            <div>
              <h3 className="text-xl font-black tracking-tight mb-1">Growth Performance</h3>
              <p className="text-gray-400 text-xs font-medium">Store optimization metrics for this period</p>
            </div>
            <div className="grid grid-cols-3 gap-6">
              {[
                { label: 'Conversion', value: '78%', color: 'bg-indigo-400 shadow-indigo-400/50' },
                { label: 'Speed Index', value: '98', color: 'bg-emerald-400 shadow-emerald-400/50' },
                { label: 'Retention', value: '62%', color: 'bg-amber-400 shadow-amber-400/50' },
              ].map(item => (
                <div key={item.label} className="space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">{item.label}</span>
                  <div className="flex flex-col">
                    <span className="text-2xl font-black">{item.value}</span>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full transition-all duration-1000`} style={{ width: String(item.value).includes('%') ? String(item.value) : '100%' }}></div>
                  </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
               Analyze Detailed Report
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm relative overflow-hidden group">
          <div className="flex flex-col h-full justify-between">
            <div className="space-y-2">
              <h3 className="text-xl font-black tracking-tight text-gray-900">Campaign Traffic</h3>
              <p className="text-gray-400 text-xs font-medium">Source analysis for incoming customers</p>
            </div>
            
            <div className="flex-1 flex items-center justify-center py-8">
              {/* Simple visual representation for "traffic" */}
              <div className="flex items-end gap-2 h-32 w-full justify-between px-4">
                {[45, 80, 55, 90, 70, 60, 85].map((h, i) => (
                  <div 
                    key={i} 
                    className="flex-1 bg-gray-50 rounded-t-lg relative group/bar"
                    style={{ height: '100%' }}
                  >
                    <div 
                      className="absolute bottom-0 left-0 right-0 bg-indigo-500 group-hover/bar:bg-indigo-600 transition-all duration-700 rounded-t-lg shadow-sm"
                      style={{ height: `${h}%` }}
                    ></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-gray-50">
              <div className="flex items-center gap-4">
                 <div className="flex items-center gap-1.5">
                   <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                   <span className="text-[10px] font-bold text-gray-400 uppercase">Organic</span>
                 </div>
                 <div className="flex items-center gap-1.5">
                   <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
                   <span className="text-[10px] font-bold text-gray-400 uppercase">Paid</span>
                 </div>
              </div>
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest cursor-pointer hover:underline">Full Analytics</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
