"use client";

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { 
  X, Plus, Upload, Loader2, Save, Trash2, 
  ChevronRight, Info, DollarSign, Package, Tag, Layers
} from 'lucide-react';
import { 
  getAdminBrands, getAdminCategories, getAdminTypes, getAdminSizes, getAdminCollections 
} from '@/lib/api/admin';
import { Product } from '@/types';
import { toast } from 'sonner';

interface ProductFormProps {
  initialData?: Product;
  onSubmit: (data: FormData) => Promise<void>;
  loading: boolean;
}

export default function ProductForm({ initialData, onSubmit, loading }: ProductFormProps) {
  const [brands, setBrands] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [types, setTypes] = useState<any[]>([]);
  const [sizes, setSizes] = useState<any[]>([]);
  const [collections, setCollections] = useState<any[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>(initialData?.images || []);

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    defaultValues: {
      name: initialData?.name || '',
      slug: initialData?.slug || '',
      price: initialData?.price || 0,
      original_price: initialData?.original_price || '',
      cost_price: initialData?.cost_price || '',
      description: initialData?.description || '',
      stock_quantity: initialData?.stock_quantity || 0,
      tags: initialData?.tags?.join(', ') || '',
      is_featured: initialData?.is_featured || false,
      is_sale: initialData?.is_sale || false,
      brandId: initialData?.brand?.id || initialData?.brandId || '',
      categoryId: initialData?.category?.id || initialData?.categoryId || '',
      productTypeId: initialData?.productType?.id || initialData?.productTypeId || '',
      sizeIds: initialData?.sizes?.map(s => s.id) || [],
      collection_id: (initialData as any)?.collections?.[0]?.collection?.id || initialData?.collection_id || '',
    }
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [b, c, t, s, coll] = await Promise.all([
          getAdminBrands(),
          getAdminCategories(),
          getAdminTypes(),
          getAdminSizes(),
          getAdminCollections()
        ]);
        setBrands(b);
        setCategories(c);
        setTypes(t);
        setSizes(s);
        setCollections(coll);
      } catch (error) {
        toast.error("Failed to fetch form options");
      }
    };
    fetchData();
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      setImageFiles(prev => [...prev, ...files]);
      const newPreviews = files.map(file => URL.createObjectURL(file));
      setImagePreviews(prev => [...prev, ...newPreviews]);
    }
  };

  const removeNewImage = (index: number) => {
    setImageFiles(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (index: number) => {
    setExistingImages(prev => prev.filter((_, i) => i !== index));
  };

  const onFormSubmit = async (data: any) => {
    const formData = new FormData();
    
    // Append existing images (the ones that weren't removed)
    existingImages.forEach(img => formData.append('images', img));

    // Append standard fields
    Object.keys(data).forEach(key => {
      if (key === 'sizeIds') {
        data.sizeIds.forEach((id: number) => formData.append('sizeIds', id.toString()));
      } else if (key === 'tags') {
        const tagsArray = data.tags.split(',').map((t: string) => t.trim()).filter(Boolean);
        tagsArray.forEach((tag: string) => formData.append('tags', tag));
      } else if (key === 'images') {
        // Skip images field from react-hook-form as we handle it manually
        return;
      } else if (data[key] !== undefined && data[key] !== '') {
        formData.append(key, data[key]);
      }
    });

    // Append new images
    imageFiles.forEach(file => {
      formData.append('images', file);
    });

    await onSubmit(formData);
  };

  const watchedName = watch('name');
  useEffect(() => {
    if (!initialData && watchedName) {
      setValue('slug', watchedName.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''));
    }
  }, [watchedName, setValue, initialData]);

  const selectedSizeIds = watch('sizeIds');

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-8 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Main Info */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* General Information */}
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                <Info size={18} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">General Information</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-[13px] font-bold text-gray-700 block mb-2">Product Name</label>
                <input 
                  {...register('name', { required: 'Name is required' })}
                  placeholder="e.g. Adidas Superstar Classic"
                  className="w-full h-12 px-4 bg-gray-50 border border-transparent rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all"
                />
                {errors.name && <p className="text-red-500 text-[11px] mt-1 font-bold">{errors.name.message as string}</p>}
              </div>

              <div>
                <label className="text-[13px] font-bold text-gray-700 block mb-2">Product Slug</label>
                <input 
                  {...register('slug', { required: 'Slug is required' })}
                  placeholder="adidas-superstar-classic"
                  className="w-full h-12 px-4 bg-gray-50 border border-transparent rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all font-mono text-[13px]"
                />
                {errors.slug && <p className="text-red-500 text-[11px] mt-1 font-bold">{errors.slug.message as string}</p>}
              </div>

              <div>
                <label className="text-[13px] font-bold text-gray-700 block mb-2">Description</label>
                <textarea 
                  {...register('description', { required: 'Description is required' })}
                  placeholder="Describe the product details, materials, and fit..."
                  rows={6}
                  className="w-full p-4 bg-gray-50 border border-transparent rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all resize-none"
                />
                {errors.description && <p className="text-red-500 text-[11px] mt-1 font-bold">{errors.description.message as string}</p>}
              </div>
            </div>
          </div>

          {/* Pricing & Inventory */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
                  <DollarSign size={18} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Pricing</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-[13px] font-bold text-gray-700 block mb-2">Selling Price (₹)</label>
                  <input 
                    type="number"
                    step="0.01"
                    {...register('price', { required: 'Price is required', min: 0 })}
                    className="w-full h-12 px-4 bg-gray-50 border border-transparent rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all font-bold"
                  />
                </div>
                <div>
                  <label className="text-[13px] font-bold text-gray-500 block mb-2">Original Price (optional)</label>
                  <input 
                    type="number"
                    step="0.01"
                    {...register('original_price')}
                    className="w-full h-12 px-4 bg-gray-50 border border-transparent rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all text-gray-500"
                  />
                </div>
                <div>
                  <label className="text-[13px] font-bold text-orange-400 block mb-2 italic">Cost Price (Admin Only)</label>
                  <input 
                    type="number"
                    step="0.01"
                    {...register('cost_price')}
                    className="w-full h-12 px-4 bg-orange-50/30 border border-transparent rounded-xl outline-none focus:bg-white focus:border-orange-500 transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600">
                  <Package size={18} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Inventory</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-[13px] font-bold text-gray-700 block mb-2">Stock Quantity</label>
                  <input 
                    type="number"
                    {...register('stock_quantity', { required: 'Stock is required', min: 0 })}
                    className="w-full h-12 px-4 bg-gray-50 border border-transparent rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all font-bold"
                  />
                </div>
                <div>
                  <label className="text-[13px] font-bold text-gray-700 block mb-2">Tags (comma separated)</label>
                  <div className="relative">
                    <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                    <input 
                      {...register('tags')}
                      placeholder="summer, limited, casual"
                      className="w-full h-12 pl-12 pr-4 bg-gray-50 border border-transparent rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>
                <div className="pt-4 space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" {...register('is_featured')} className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    <span className="text-sm font-bold text-gray-700 group-hover:text-blue-600 transition-colors">Featured Product</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" {...register('is_sale')} className="w-5 h-5 rounded border-gray-300 text-red-600 focus:ring-red-500" />
                    <span className="text-sm font-bold text-gray-700 group-hover:text-red-600 transition-colors">On Sale</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Media */}
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-pink-50 flex items-center justify-center text-pink-600">
                <Upload size={18} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Product Media</h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {/* Existing Images */}
              {existingImages.map((url, index) => (
                <div key={`existing-${index}`} className="relative aspect-square rounded-2xl overflow-hidden border group">
                  <img src={url} alt="Product" className="w-full h-full object-cover" />
                  <button 
                    type="button"
                    onClick={() => removeExistingImage(index)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 size={14} />
                  </button>
                  <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/50 text-white text-[8px] font-bold rounded uppercase">Existing</div>
                </div>
              ))}

              {/* New Previews */}
              {imagePreviews.map((url, index) => (
                <div key={`new-${index}`} className="relative aspect-square rounded-2xl overflow-hidden border border-blue-100 group">
                  <img src={url} alt="Preview" className="w-full h-full object-cover" />
                  <button 
                    type="button"
                    onClick={() => removeNewImage(index)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 size={14} />
                  </button>
                  <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-blue-500 text-white text-[8px] font-bold rounded uppercase animate-pulse">New</div>
                </div>
              ))}

              {/* Upload Button */}
              <label className="aspect-square rounded-2xl border-2 border-dashed border-gray-100 flex flex-col items-center justify-center gap-2 hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer group">
                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-blue-100 group-hover:text-blue-600 transition-all">
                  <Plus size={24} />
                </div>
                <span className="text-[11px] font-bold text-gray-400 group-hover:text-blue-600">Add Images</span>
                <input type="file" multiple accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>
            </div>
            <p className="text-[11px] text-gray-400 italic">You can upload up to 10 images. First image will be the primary thumbnail.</p>
          </div>
        </div>

        {/* Right Column: Taxonomy */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6 sticky top-24">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600">
                <Layers size={18} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Taxonomy</h3>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-[13px] font-bold text-gray-700 block mb-2">Brand</label>
                <select 
                  {...register('brandId')}
                  className="w-full h-12 px-4 bg-gray-50 border border-transparent rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all appearance-none cursor-pointer"
                >
                  <option value="">Select Brand</option>
                  {brands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </div>

              <div>
                <label className="text-[13px] font-bold text-gray-700 block mb-2">Category</label>
                <select 
                  {...register('categoryId')}
                  className="w-full h-12 px-4 bg-gray-50 border border-transparent rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all appearance-none cursor-pointer"
                >
                  <option value="">Select Category</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>

              <div>
                <label className="text-[13px] font-bold text-gray-700 block mb-2">Product Type</label>
                <select 
                  {...register('productTypeId')}
                  className="w-full h-12 px-4 bg-gray-50 border border-transparent rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all appearance-none cursor-pointer"
                >
                  <option value="">Select Type</option>
                  {types.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>

              <div>
                <label className="text-[13px] font-bold text-gray-700 block mb-2">Collection (optional)</label>
                <select 
                  {...register('collection_id')}
                  className="w-full h-12 px-4 bg-gray-50 border border-transparent rounded-xl outline-none focus:bg-white focus:border-blue-500 transition-all appearance-none cursor-pointer"
                >
                  <option value="">None</option>
                  {collections.map(coll => <option key={coll.id} value={coll.id}>{coll.name}</option>)}
                </select>
              </div>

              <div>
                <label className="text-[13px] font-bold text-gray-700 block mb-2">Available Sizes</label>
                <div className="grid grid-cols-3 gap-2">
                  {sizes.map(s => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        const current = selectedSizeIds || [];
                        const next = current.includes(s.id) 
                          ? current.filter((id: number) => id !== s.id)
                          : [...current, s.id];
                        setValue('sizeIds', next);
                      }}
                      className={`h-10 rounded-xl text-xs font-bold transition-all border ${
                        (selectedSizeIds || []).includes(s.id)
                          ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-200'
                          : 'bg-gray-50 text-gray-400 border-transparent hover:bg-gray-100'
                      }`}
                    >
                      {s.value}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-50">
              <button 
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-[#3d5af1] text-white rounded-2xl font-black uppercase tracking-widest text-sm hover:shadow-xl shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                {initialData ? 'Update Product' : 'Publish Product'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
