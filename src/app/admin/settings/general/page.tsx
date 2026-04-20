"use client";

import React, { useState, useEffect } from 'react';
import { getSettings, updateAdminSettings } from '@/lib/api';
import { GlobalSettings, UpdateSettingsDto } from '@/types';
import { Save, Globe, Palette, Share2, Upload, Type, Trash2, Plus } from 'lucide-react';
import { toast } from 'sonner';

export default function GeneralSettingPage() {
  const [settings, setSettings] = useState<Partial<GlobalSettings>>({
    topbar_text: '',
    navbar_bg_color: '#ffffff',
    footer_address: '',
    social_links: { facebook: '', instagram: '', twitter: '' },
    ui_strings: {}
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const data = await getSettings();
      setSettings(data);
    } catch (error) {
      console.error('Failed to fetch settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('topbar_text', settings.topbar_text || '');
      formData.append('navbar_bg_color', settings.navbar_bg_color || '#ffffff');
      formData.append('footer_address', JSON.stringify(settings.footer_address || {}));
      formData.append('social_links', JSON.stringify(settings.social_links || {}));
      formData.append('ui_strings', JSON.stringify(settings.ui_strings || {}));
      
      if (logoFile) formData.append('logo', logoFile);

      await updateAdminSettings(formData as UpdateSettingsDto);
      toast.success('Settings updated successfully');
    } catch (error) {
      toast.error('Failed to update settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="animate-pulse space-y-6"><div className="h-64 bg-gray-100 rounded-2xl"></div></div>;

  return (
    <form onSubmit={handleSave} className="space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-gray-900 tracking-tight uppercase">General Configuration</h2>
          <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">Branding, UI Labels and System Settings</p>
        </div>
        <button 
          type="submit" 
          disabled={saving}
          className="flex items-center gap-2 px-8 py-3 bg-black text-white text-[11px] font-black uppercase tracking-widest rounded-2xl hover:bg-gray-800 transition-all shadow-xl disabled:opacity-50"
        >
          <Save size={18} /> {saving ? 'Saving...' : 'Save Configuration'}
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        {/* Appearance Section */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-8">
          <div className="flex items-center gap-4 border-b border-gray-50 pb-6">
            <Palette className="text-indigo-600" size={20} />
            <h3 className="text-lg font-black uppercase tracking-tight">Branding & Identity</h3>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Store Logo</label>
              <div className="flex items-center gap-6 p-6 border-2 border-dashed border-gray-100 rounded-3xl bg-gray-50/50 hover:bg-white hover:border-indigo-100 transition-all group cursor-pointer relative overflow-hidden">
                <input 
                  type="file" 
                  onChange={(e) => setLogoFile(e.target.files?.[0] || null)} 
                  className="absolute inset-0 opacity-0 cursor-pointer z-10"
                />
                <div className="w-20 h-20 rounded-2xl bg-white border border-gray-100 overflow-hidden flex items-center justify-center p-2 shadow-sm">
                   {logoFile ? (
                     <img src={URL.createObjectURL(logoFile)} alt="Logo Preview" className="w-full h-full object-contain" />
                   ) : settings.logo_url ? (
                     <img src={settings.logo_url} alt="Logo" className="w-full h-full object-contain" />
                   ) : (
                     <Upload size={24} className="text-gray-300" />
                   )}
                </div>
                <div className="text-left">
                  <span className="text-[12px] font-black text-gray-900 block mb-1">Upload New Logo</span>
                  <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">SVG, PNG or WEBP (Max 2MB)</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
               <div className="space-y-3">
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Navbar Color</label>
                  <div className="flex items-center gap-3">
                    <input 
                      type="color" 
                      value={settings.navbar_bg_color} 
                      onChange={(e) => setSettings({...settings, navbar_bg_color: e.target.value})}
                      className="w-12 h-12 border-0 rounded-xl cursor-pointer overflow-hidden p-0 shadow-sm"
                    />
                    <input 
                      type="text" 
                      value={settings.navbar_bg_color} 
                      onChange={(e) => setSettings({...settings, navbar_bg_color: e.target.value})}
                      className="h-12 flex-1 bg-gray-50 border border-gray-100 rounded-xl px-4 text-[13px] font-black uppercase"
                    />
                  </div>
               </div>
               {/* Reserved for future theme settings */}
            </div>
          </div>
        </div>

        {/* Dynamic UI Labels */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-8">
          <div className="flex items-center gap-4 border-b border-gray-50 pb-6">
            <Type className="text-indigo-600" size={20} />
            <h3 className="text-lg font-black uppercase tracking-tight">UI Labels & Text</h3>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Top Announcement Bar</label>
              <input 
                type="text"
                value={settings.topbar_text}
                onChange={(e) => setSettings({...settings, topbar_text: e.target.value})}
                placeholder="FREE SHIPPING ON ALL ORDERS OVER ₹2000"
                className="w-full h-14 bg-gray-50 border border-gray-100 rounded-2xl px-6 text-[13px] font-black uppercase focus:bg-white transition-all outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-3">
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Dashboard Welcome</label>
                  <input 
                    type="text"
                    value={(settings.ui_strings as any)?.dashboard_welcome || ''}
                    onChange={(e) => setSettings({
                       ...settings, 
                       ui_strings: { ...(settings.ui_strings as any), dashboard_welcome: e.target.value } 
                    })}
                    placeholder="Welcome back, {name}"
                    className="w-full h-12 bg-gray-50 border border-gray-100 rounded-xl px-4 text-[12px] font-bold"
                  />
               </div>
               <div className="space-y-3">
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Cart Empty Message</label>
                  <input 
                    type="text"
                    value={(settings.ui_strings as any)?.cart_empty || ''}
                    onChange={(e) => setSettings({ 
                       ...settings, 
                       ui_strings: { ...(settings.ui_strings as any), cart_empty: e.target.value } 
                    })}
                    className="w-full h-12 bg-gray-50 border border-gray-100 rounded-xl px-4 text-[12px] font-bold"
                  />
               </div>
            </div>
          </div>
        </div>

        {/* Global Contact & Social */}
        <div className="xl:col-span-2 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-8">
          <div className="flex items-center gap-4 border-b border-gray-50 pb-6">
            <Globe className="text-indigo-600" size={20} />
            <h3 className="text-lg font-black uppercase tracking-tight">Contact & Connectivity</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
             <div className="space-y-6">
                <div>
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Registered Business Address</label>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="md:col-span-2 space-y-1.5">
                        <span className="text-[10px] font-bold text-gray-400 uppercase">Company Name</span>
                        <input 
                          type="text"
                          value={settings.footer_address?.company || ''}
                          onChange={(e) => setSettings({...settings, footer_address: {...settings.footer_address, company: e.target.value}})}
                          className="w-full h-10 bg-gray-50 border border-gray-100 rounded-lg px-4 text-[12px] font-bold"
                        />
                     </div>
                     <div className="space-y-1.5">
                        <span className="text-[10px] font-bold text-gray-400 uppercase">Street</span>
                        <input 
                          type="text"
                          value={settings.footer_address?.street || ''}
                          onChange={(e) => setSettings({...settings, footer_address: {...settings.footer_address, street: e.target.value}})}
                          className="w-full h-10 bg-gray-50 border border-gray-100 rounded-lg px-4 text-[12px] font-bold"
                        />
                     </div>
                     <div className="space-y-1.5">
                        <span className="text-[10px] font-bold text-gray-400 uppercase">Area</span>
                        <input 
                          type="text"
                          value={settings.footer_address?.area || ''}
                          onChange={(e) => setSettings({...settings, footer_address: {...settings.footer_address, area: e.target.value}})}
                          className="w-full h-10 bg-gray-50 border border-gray-100 rounded-lg px-4 text-[12px] font-bold"
                        />
                     </div>
                     <div className="space-y-1.5">
                        <span className="text-[10px] font-bold text-gray-400 uppercase">City & State</span>
                        <input 
                          type="text"
                          value={settings.footer_address?.city || ''}
                          onChange={(e) => setSettings({...settings, footer_address: {...settings.footer_address, city: e.target.value}})}
                          className="w-full h-10 bg-gray-50 border border-gray-100 rounded-lg px-4 text-[12px] font-bold"
                        />
                     </div>
                     <div className="space-y-1.5">
                        <span className="text-[10px] font-bold text-gray-400 uppercase">Zip Code</span>
                        <input 
                          type="text"
                          value={settings.footer_address?.zip || ''}
                          onChange={(e) => setSettings({...settings, footer_address: {...settings.footer_address, zip: e.target.value}})}
                          className="w-full h-10 bg-gray-50 border border-gray-100 rounded-lg px-4 text-[12px] font-bold"
                        />
                     </div>
                   </div>
                </div>
             </div>

             <div className="space-y-8">
                <div>
                   <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Footer Info & WhatsApp</label>
                   <div className="grid grid-cols-1 gap-4">
                      <div className="relative group">
                          <input 
                            type="text" 
                            value={settings.ui_strings?.business_email || ''}
                            onChange={(e) => setSettings({
                              ...settings, 
                              ui_strings: { ...(settings.ui_strings as any), business_email: e.target.value }
                            })}
                            placeholder="support@hypefly.com"
                            className="w-full h-12 pl-32 pr-6 bg-gray-50 border border-gray-100 rounded-xl text-[12px] font-bold focus:bg-white transition-all outline-none"
                          />
                          <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 border-r border-gray-200 pr-4">
                              <span className="text-[10px] font-black uppercase tracking-widest text-gray-900">Email</span>
                          </div>
                      </div>
                      <div className="relative group">
                          <input 
                            type="text" 
                            value={settings.ui_strings?.whatsapp_url || ''}
                            onChange={(e) => setSettings({
                              ...settings, 
                              ui_strings: { ...(settings.ui_strings as any), whatsapp_url: e.target.value }
                            })}
                            placeholder="https://wa.me/911234567890"
                            className="w-full h-12 pl-32 pr-6 bg-gray-50 border border-gray-100 rounded-xl text-[12px] font-bold focus:bg-white transition-all outline-none"
                          />
                          <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 border-r border-gray-200 pr-4">
                              <span className="text-[10px] font-black uppercase tracking-widest text-gray-900">WhatsApp</span>
                          </div>
                      </div>
                   </div>
                </div>

                <div className="space-y-6">
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Social Media URLS</label>
                  <div className="grid grid-cols-1 gap-4">
                    {['instagram', 'facebook', 'twitter'].map((platform) => (
                      <div key={platform} className="relative group">
                        <input 
                          type="text" 
                          value={(settings.social_links as any)?.[platform] || ''}
                          onChange={(e) => setSettings({
                            ...settings, 
                            social_links: { ...(settings.social_links as any), [platform]: e.target.value }
                          })}
                          placeholder={`https://${platform}.com/hypefly`}
                          className="w-full h-12 pl-32 pr-6 bg-gray-50 border border-gray-100 rounded-xl text-[12px] font-bold focus:bg-white transition-all outline-none"
                        />
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 border-r border-gray-200 pr-4">
                            <Share2 size={14} className="text-gray-400" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-900">{platform}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
             </div>
          </div>
        </div>

        {/* Footer Categories Editor */}
        <div className="xl:col-span-2 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-8">
           <div className="flex items-center gap-4 border-b border-gray-50 pb-6">
            <Share2 className="text-indigo-600" size={20} />
            <h3 className="text-lg font-black uppercase tracking-tight">Footer Category Columns</h3>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
             {(settings.footer_columns || []).map((col: any, colIdx: number) => (
               <div key={colIdx} className="p-6 bg-gray-50/50 border border-gray-100 rounded-2xl space-y-4">
                  <div className="flex items-center justify-between">
                    <input 
                      type="text"
                      value={col.title}
                      onChange={(e) => {
                        const newCols = [...(settings.footer_columns || [])];
                        newCols[colIdx].title = e.target.value;
                        setSettings({...settings, footer_columns: newCols});
                      }}
                      className="bg-transparent border-b border-gray-200 font-black uppercase text-sm outline-none focus:border-black"
                    />
                    <button 
                      type="button"
                      onClick={() => {
                        const newCols = settings.footer_columns.filter((_: any, i: number) => i !== colIdx);
                        setSettings({...settings, footer_columns: newCols});
                      }}
                      className="text-red-400 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="space-y-4">
                    {col.categories.map((cat: any, catIdx: number) => (
                      <div key={catIdx} className="pl-4 border-l-2 border-gray-200 space-y-2">
                        <div className="flex items-center justify-between">
                          <input 
                            type="text"
                            value={cat.name}
                            onChange={(e) => {
                              const newCols = [...settings.footer_columns];
                              newCols[colIdx].categories[catIdx].name = e.target.value;
                              setSettings({...settings, footer_columns: newCols});
                            }}
                            className="text-[12px] font-bold text-gray-700 bg-transparent outline-none"
                          />
                          <button 
                            type="button"
                            onClick={() => {
                              const newCols = [...settings.footer_columns];
                              newCols[colIdx].categories = newCols[colIdx].categories.filter((_: any, i: number) => i !== catIdx);
                              setSettings({...settings, footer_columns: newCols});
                            }}
                            className="text-gray-300 hover:text-red-400"
                          >
                            <Plus size={14} className="rotate-45" />
                          </button>
                        </div>
                        <input 
                          type="text"
                          value={cat.links.join(', ')}
                          onChange={(e) => {
                            const newCols = [...settings.footer_columns];
                            newCols[colIdx].categories[catIdx].links = e.target.value.split(',').map(s => s.trim());
                            setSettings({...settings, footer_columns: newCols});
                          }}
                          placeholder="Link 1, Link 2, Link 3"
                          className="w-full text-[11px] text-gray-400 bg-white p-2 rounded-lg border border-gray-100"
                        />
                      </div>
                    ))}
                    <button 
                      type="button"
                      onClick={() => {
                        const newCols = [...settings.footer_columns];
                        newCols[colIdx].categories.push({ name: 'New Category', links: [] });
                        setSettings({...settings, footer_columns: newCols});
                      }}
                      className="text-[10px] font-black uppercase text-indigo-600 hover:text-indigo-800"
                    >
                      + Add Category
                    </button>
                  </div>
               </div>
             ))}
             <button 
                type="button"
                onClick={() => setSettings({...settings, footer_columns: [...(settings.footer_columns || []), { title: 'New Column', categories: [] }]})}
                className="p-8 border-2 border-dashed border-gray-100 rounded-3xl text-gray-400 font-bold uppercase text-[11px] hover:bg-gray-50 hover:border-indigo-100 transition-all"
             >
               + Add Footer Column
             </button>
          </div>
        </div>
      </div>
    </form>
  );
}
