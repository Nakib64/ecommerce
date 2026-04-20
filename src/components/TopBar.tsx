"use client";

import React from 'react';
import Link from 'next/link';
import { useGlobalSettings } from '@/hooks/useGlobalSettings';

export default function TopBar() {
  const { data, isLoading } = useGlobalSettings();

  if (isLoading || !data) return <div className="w-full bg-[#1A202C] h-[40px] animate-pulse" />;
  if (!data.topBar.message) return null;

  return (
    <div className="w-full bg-[#1A202C] text-white flex items-center justify-center py-[10px] sm:py-[12px] px-4">
      <span className="text-[10px] md:text-[13px] font-medium uppercase tracking-[0.05em] text-center">
        {data.topBar.message}
      </span>
    </div>
  );
}
