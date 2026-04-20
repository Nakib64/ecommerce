"use client";

import React, { useState, useEffect } from 'react';
import { getLandingPage, updateAdminLandingPage, uploadImage } from '@/lib/api';
import { Save, Image as ImageIcon, Plus, Trash2, ArrowRight, Layout } from 'lucide-react';
import { toast } from 'sonner';

export default function LandingPageSettings() {
  const [data, setData] = useState<any>({
    hero_slides: [],
    spotlight_config: { title: '', subtitle: '', collection_slug: '' },
    category_sections: { title: '', items: [] },
    promo_sections: { banner1: {}, banner2: {} }
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const result = await getLandingPage();
      setData(result);
    } catch (error) {
      console.error('Failed to fetch landing page config:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      // Strip out read-only properties that strict DTO validation rejects
      const { id, updated_at, created_at, ...payload } = data;
      
      await updateAdminLandingPage(payload);
      toast.success('Landing page updated successfully');
    } catch (error) {
      toast.error('Failed to update landing page');
    } finally {
      setSaving(false);
    }
  };

  const updateHeroSlide = (index: number, field: string, value: string) => {
    const newSlides = [...data.hero_slides];
    newSlides[index] = { ...newSlides[index], [field]: value };
    setData({ ...data, hero_slides: newSlides });
  };

  const addHeroSlide = () => {
    setData({ ...data, hero_slides: [...data.hero_slides, { image: '', link: '' }] });
  };

  const removeHeroSlide = (index: number) => {
    setData({ ...data, hero_slides: data.hero_slides.filter((_: any, i: number) => i !== index) });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, updateCallback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      toast.loading('Uploading image...', { id: 'upload' });
      const { url } = await uploadImage(file);
      updateCallback(url);
      toast.success('Image uploaded successfully', { id: 'upload' });
    } catch (error) {
      toast.error('Failed to upload image', { id: 'upload' });
      console.error(error);
    }
  };

  if (loading) return <div className="animate-pulse space-y-8"><div className="h-96 bg-gray-100 rounded-3xl" /></div>;

  return (
    <div className="space-y-10 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-gray-900 mb-1">Landing Page Manager</h1>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Configure your homepage layout and featured content</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-3 px-8 py-3 bg-black text-white rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-gray-800 transition-all shadow-xl disabled:opacity-50"
        >
          <Save size={18} /> {saving ? 'Saving...' : 'Publish Changes'}
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        {/* Hero Slider Section */}
        <section className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm space-y-8">
           <div className="flex items-center justify-between border-b border-gray-50 pb-6">
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                    <Layout size={20} />
                 </div>
                 <h2 className="text-lg font-black uppercase tracking-tight">Hero Slider</h2>
              </div>
              <button 
                onClick={addHeroSlide}
                className="p-2 bg-gray-50 text-gray-400 hover:text-black rounded-lg transition-colors"
                title="Add Slide"
              >
                 <Plus size={20} />
              </button>
           </div>

           <div className="space-y-6">
              {data.hero_slides?.map((slide: any, index: number) => (
                 <div key={index} className="p-6 bg-gray-50/50 rounded-2xl border border-gray-100 group relative">
                    <button 
                      onClick={() => removeHeroSlide(index)}
                      className="absolute -top-2 -right-2 w-8 h-8 bg-white border border-gray-100 rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 shadow-sm opacity-0 group-hover:opacity-100 transition-all"
                    >
                       <Trash2 size={14} />
                    </button>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-4">
                          <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Slide Image URL</label>
                          <div className="flex gap-2">
                            <input 
                               type="text" 
                               value={slide.image}
                               onChange={(e) => updateHeroSlide(index, 'image', e.target.value)}
                               placeholder="https://..."
                               className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl text-xs font-medium focus:ring-1 focus:ring-indigo-500/20"
                            />
                            <label className="cursor-pointer bg-gray-50 border border-gray-200 rounded-xl px-4 flex items-center justify-center hover:bg-gray-100 transition-colors">
                              <input 
                                type="file" 
                                className="hidden" 
                                accept="image/*"
                                onChange={(e) => handleImageUpload(e, (url) => updateHeroSlide(index, 'image', url))}
                              />
                              <ImageIcon size={18} className="text-gray-500" />
                            </label>
                          </div>
                          {slide.image && (
                            <img src={slide.image} alt="Preview" className="w-full h-16 object-cover rounded-lg mt-2 opacity-50" />
                          )}
                       </div>
                       <div className="space-y-4">
                          <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Target Link</label>
                          <input 
                             type="text" 
                             value={slide.link}
                             onChange={(e) => updateHeroSlide(index, 'link', e.target.value)}
                             placeholder="/collections/..."
                             className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl text-xs font-medium focus:ring-1 focus:ring-indigo-500/20"
                          />
                       </div>
                    </div>
                 </div>
              ))}
              {(!data.hero_slides || data.hero_slides.length === 0) && (
                 <div className="text-center py-10 text-gray-400 font-bold uppercase text-[10px] tracking-widest">No slides configured</div>
              )}
           </div>
        </section>

        {/* Spotlight Configuration */}
        <section className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm space-y-8">
           <div className="flex items-center gap-4 border-b border-gray-50 pb-6">
              <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
                 <ImageIcon size={20} />
              </div>
              <h2 className="text-lg font-black uppercase tracking-tight">Spotlight Section</h2>
           </div>

           <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-4">
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Section Title</label>
                    <input 
                       type="text" 
                       value={data.spotlight_config?.title}
                       onChange={(e) => setData({ ...data, spotlight_config: { ...data.spotlight_config, title: e.target.value } })}
                       className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-xs font-black uppercase"
                    />
                 </div>
                 <div className="space-y-4">
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Collection Slug</label>
                    <input 
                       type="text" 
                       value={data.spotlight_config?.collection_slug}
                       onChange={(e) => setData({ ...data, spotlight_config: { ...data.spotlight_config, collection_slug: e.target.value } })}
                       placeholder="e.g. spotlight-drops"
                       className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-xs font-medium"
                    />
                 </div>
              </div>
              <div className="space-y-4">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Section Subtitle</label>
                <input 
                   type="text" 
                   value={data.spotlight_config?.subtitle}
                   onChange={(e) => setData({ ...data, spotlight_config: { ...data.spotlight_config, subtitle: e.target.value } })}
                   className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-xs font-medium"
                />
              </div>
           </div>
        </section>

        {/* Categories Section */}
        <section className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm space-y-8">
           <div className="flex items-center gap-4 border-b border-gray-50 pb-6">
              <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                 <Layout size={20} />
              </div>
              <h2 className="text-lg font-black uppercase tracking-tight">Categories Section</h2>
           </div>

           <div className="space-y-6">
              <div className="space-y-4">
                 <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Section Title</label>
                 <input 
                    type="text" 
                    value={data.category_sections?.title}
                    onChange={(e) => setData({ ...data, category_sections: { ...data.category_sections, title: e.target.value } })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-xs font-black uppercase"
                 />
              </div>
              <div className="p-4 bg-indigo-50/30 rounded-2xl border border-indigo-50">
                 <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest leading-relaxed">
                   Currently displays categories marked as featured in the Categories database. 
                   Manage those in <Link href="/admin/products/categories" className="underline text-indigo-600">Product Categories</Link>.
                 </p>
              </div>
           </div>
        </section>

        {/* Promo Banners */}
        <section className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm space-y-8">
           <div className="flex items-center gap-4 border-b border-gray-50 pb-6">
              <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center text-rose-600">
                 <ImageIcon size={20} />
              </div>
              <h2 className="text-lg font-black uppercase tracking-tight">Promo Banner Config</h2>
           </div>

           <div className="space-y-6">
              <div className="p-6 bg-gray-50/50 rounded-2xl border border-gray-100">
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Banner 1 (Main Section)</p>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input 
                       type="text" 
                       placeholder="Title"
                       value={data.promo_sections?.banner1?.title || ''}
                       onChange={(e) => setData({ ...data, promo_sections: { ...data.promo_sections, banner1: { ...data.promo_sections.banner1, title: e.target.value } } })}
                       className="px-4 py-2.5 bg-white border border-gray-100 rounded-xl text-[11px] font-bold"
                    />
                    <input 
                       type="text" 
                       placeholder="Link"
                       value={data.promo_sections?.banner1?.link || ''}
                       onChange={(e) => setData({ ...data, promo_sections: { ...data.promo_sections, banner1: { ...data.promo_sections.banner1, link: e.target.value } } })}
                       className="px-4 py-2.5 bg-white border border-gray-100 rounded-xl text-[11px] font-medium"
                    />
                     <div className="flex gap-2 col-span-1 md:col-span-2 mt-2">
                            <input 
                               type="text" 
                               placeholder="Image URL"
                               value={data.promo_sections?.banner1?.image || ''}
                               onChange={(e) => setData({ ...data, promo_sections: { ...data.promo_sections, banner1: { ...data.promo_sections.banner1, image: e.target.value } } })}
                               className="flex-1 px-4 py-2.5 bg-white border border-gray-100 rounded-xl text-[11px] font-medium"
                            />
                            <label className="cursor-pointer bg-white border border-gray-100 rounded-xl px-4 flex items-center justify-center hover:bg-gray-50 transition-colors">
                              <input 
                                type="file" 
                                className="hidden" 
                                accept="image/*"
                                onChange={(e) => handleImageUpload(e, (url) => setData({ ...data, promo_sections: { ...data.promo_sections, banner1: { ...data.promo_sections.banner1, image: url } } }))}
                              />
                              <ImageIcon size={18} className="text-gray-500" />
                            </label>
                     </div>
                     {data.promo_sections?.banner1?.image && (
                        <div className="col-span-1 md:col-span-2 mt-2">
                           <img src={data.promo_sections.banner1.image} alt="Preview" className="w-full h-20 object-cover rounded-lg opacity-80" />
                        </div>
                     )}
                  </div>
              </div>

              <div className="p-6 bg-gray-50/50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Banner 2 (Secondary Section)</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <input 
                        type="text" 
                        placeholder="Title"
                        value={data.promo_sections?.banner2?.title || ''}
                        onChange={(e) => setData({ ...data, promo_sections: { ...data.promo_sections, banner2: { ...data.promo_sections.banner2, title: e.target.value } } })}
                        className="px-4 py-2.5 bg-white border border-gray-100 rounded-xl text-[11px] font-bold"
                     />
                     <input 
                        type="text" 
                        placeholder="Link"
                        value={data.promo_sections?.banner2?.link || ''}
                        onChange={(e) => setData({ ...data, promo_sections: { ...data.promo_sections, banner2: { ...data.promo_sections.banner2, link: e.target.value } } })}
                        className="px-4 py-2.5 bg-white border border-gray-100 rounded-xl text-[11px] font-medium"
                     />
                     <div className="flex gap-2 col-span-1 md:col-span-2 mt-2">
                            <input 
                               type="text" 
                               placeholder="Image URL"
                               value={data.promo_sections?.banner2?.image || ''}
                               onChange={(e) => setData({ ...data, promo_sections: { ...data.promo_sections, banner2: { ...data.promo_sections.banner2, image: e.target.value } } })}
                               className="flex-1 px-4 py-2.5 bg-white border border-gray-100 rounded-xl text-[11px] font-medium"
                            />
                            <label className="cursor-pointer bg-white border border-gray-100 rounded-xl px-4 flex items-center justify-center hover:bg-gray-50 transition-colors">
                              <input 
                                type="file" 
                                className="hidden" 
                                accept="image/*"
                                onChange={(e) => handleImageUpload(e, (url) => setData({ ...data, promo_sections: { ...data.promo_sections, banner2: { ...data.promo_sections.banner2, image: url } } }))}
                              />
                              <ImageIcon size={18} className="text-gray-500" />
                            </label>
                     </div>
                     {data.promo_sections?.banner2?.image && (
                        <div className="col-span-1 md:col-span-2 mt-2">
                           <img src={data.promo_sections.banner2.image} alt="Preview" className="w-full h-20 object-cover rounded-lg opacity-80" />
                        </div>
                     )}
                  </div>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
}

const Link = ({ href, children, className }: any) => (
  <a href={href} className={className}>{children}</a>
);
