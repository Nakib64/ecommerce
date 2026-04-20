"use client";

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getAdminProductById, updateAdminProduct } from '@/lib/api/admin';
import ProductForm from '@/components/admin/ProductForm';
import { toast } from 'sonner';
import { Product } from '@/types';

// NOTE: Re-importing from correct icon set if lucide-react is used elsewhere
import { ChevronLeft as ChevronIcon, Loader2 as LoaderIcon } from 'lucide-react';

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const id = Number(params.id);
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getAdminProductById(id);
        setProduct(data);
      } catch (error) {
        toast.error("Failed to fetch product details");
        router.push('/admin/products');
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProduct();
  }, [id, router]);

  const handleSubmit = async (formData: FormData) => {
    setUpdating(true);
    try {
      await updateAdminProduct(id, formData);
      toast.success("Product updated successfully!");
      router.refresh();
      router.push('/admin/products');
    } catch (error) {
      console.error(error);
      toast.error("Failed to update product");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-4">
        <LoaderIcon className="animate-spin text-blue-600" size={40} />
        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest animate-pulse">Loading Product Data...</p>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 text-gray-900">
      <div className="px-4 flex flex-col gap-2">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-400 hover:text-blue-600 transition-colors w-fit group"
        >
          <ChevronIcon size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-wider">Back to Products</span>
        </button>
        <div className="flex items-center gap-4 flex-wrap">
           <h1 className="text-4xl font-black text-gray-900 tracking-tight">Edit Product</h1>
           <span className="px-4 py-1.5 bg-gray-100 text-gray-400 rounded-full text-xs font-mono font-bold mt-2">ID: #{product.id}</span>
           <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest mt-2">{product.slug}</span>
        </div>
      </div>

      <div className="px-4">
        <ProductForm initialData={product} onSubmit={handleSubmit} loading={updating} />
      </div>
    </div>
  );
}
