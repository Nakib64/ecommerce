"use client";

import React, { Suspense } from 'react';
import OrdersList from './OrdersList';

export default function AdminOrdersPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center py-40">
        <div className="text-gray-400 font-bold uppercase tracking-widest text-xs animate-pulse text-center">
          Initializing Orders...
        </div>
      </div>
    }>
      <OrdersList />
    </Suspense>
  );
}
