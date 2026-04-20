"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createAdminProduct } from '@/lib/api/admin';
import ProductForm from '@/components/admin/ProductForm';
import { ChevronLeft } from 'lucide-react';
import { toast } from 'sonner';

export default function NewProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    setLoading(true);
    try {
      await createAdminProduct(formData);
      toast.success("Product created successfully!");
      router.push('/admin/products');
    } catch (error) {
      console.error(error);
      toast.error("Failed to create product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-2">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-400 hover:text-blue-600 transition-colors w-fit group"
        >
          <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-wider">Back to Products</span>
        </button>
        <h1 className="text-4xl font-black text-gray-900 tracking-tight">Add New Product</h1>
      </div>

      <ProductForm onSubmit={handleSubmit} loading={loading} />
    </div>
  );
}
