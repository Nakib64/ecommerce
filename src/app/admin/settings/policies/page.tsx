"use client";

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { getSettings, updateAdminSettings } from '@/lib/api';
import { GlobalSettings } from '@/types';
import { Save, FileText, Info, ShieldCheck, Truck, RotateCcw, Contact, UserCheck } from 'lucide-react';
import { toast } from 'sonner';

import 'react-quill-new/dist/quill.snow.css';
const ReactQuill = dynamic(() => import('react-quill-new'), { ssr: false });

const POLICY_FIELDS = [
  { key: 'about', label: 'About Us', icon: Info },
  { key: 'privacy', label: 'Privacy Policy', icon: ShieldCheck },
  { key: 'terms', label: 'Terms & Conditions', icon: FileText },
  { key: 'shipping', label: 'Shipping Policy', icon: Truck },
  { key: 'returns', label: 'Return Policy', icon: RotateCcw },
  { key: 'contact', label: 'Contact Us', icon: Contact },
  { key: 'authProcess', label: 'Authentication Process', icon: UserCheck },
];

export default function PolicySettings() {
  const [settings, setSettings] = useState<Partial<GlobalSettings>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('about');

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

  const handleSave = async () => {
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('policy_content', JSON.stringify(settings.policy_content || {}));
      
      await updateAdminSettings(formData as any);
      toast.success('Policies updated successfully');
    } catch (error) {
      toast.error('Failed to update policies');
    } finally {
      setSaving(false);
    }
  };

  const updatePolicy = (key: string, value: string) => {
    setSettings({
      ...settings,
      policy_content: {
        ...(settings.policy_content as any || {}),
        [key]: value
      }
    });
  };

  if (loading) return <div className="animate-pulse space-y-8"><div className="h-96 bg-gray-100 rounded-3xl" /></div>;

  return (
    <div className="space-y-10 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-gray-900 mb-1">Business Policies</h1>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Edit the legal and informational content of your website</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-3 px-8 py-3 bg-black text-white rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-gray-800 transition-all shadow-xl disabled:opacity-50"
        >
          <Save size={18} /> {saving ? 'Saving...' : 'Save All Policies'}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Sidebar Tabs */}
        <aside className="w-full lg:w-72 shrink-0">
           <div className="bg-white rounded-3xl border border-gray-100 p-4 shadow-sm space-y-1">
              {POLICY_FIELDS.map((policy) => (
                 <button
                   key={policy.key}
                   onClick={() => setActiveTab(policy.key)}
                   className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 group ${
                     activeTab === policy.key 
                       ? 'bg-black text-white shadow-xl shadow-black/10' 
                       : 'text-gray-400 hover:bg-gray-50 hover:text-black'
                   }`}
                 >
                    <policy.icon size={20} className={activeTab === policy.key ? 'text-white' : 'group-hover:scale-110 transition-transform'} />
                    <span className="text-[12px] font-black uppercase tracking-widest">{policy.label}</span>
                 </button>
              ))}
           </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 bg-white rounded-3xl border border-gray-100 p-8 md:p-12 shadow-sm min-h-[600px] flex flex-col">
           {POLICY_FIELDS.map((policy) => (
              activeTab === policy.key && (
                 <div key={policy.key} className="flex-1 flex flex-col space-y-8 animate-in fade-in duration-500">
                    <div className="flex items-center gap-4 border-b border-gray-50 pb-6">
                       <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-black">
                          <policy.icon size={24} />
                       </div>
                       <div>
                          <h2 className="text-xl font-black uppercase tracking-tight">{policy.label}</h2>
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Currently editing {policy.label} content</p>
                       </div>
                    </div>

                    <div className="flex-1 pb-16 h-full min-h-[500px]">
                       <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-4">Page Body Content (Rich Text Editor)</label>
                       <div className="bg-white rounded-2xl overflow-hidden h-full flex flex-col border border-gray-200">
                         <ReactQuill 
                           theme="snow"
                           value={(settings.policy_content as any)?.[policy.key] || ''}
                           onChange={(content) => updatePolicy(policy.key, content)}
                           placeholder={`Write the ${policy.label} here using the rich text editor...`}
                           modules={{
                             toolbar: [
                               [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
                               ['bold', 'italic', 'underline', 'strike'],
                               [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                               [{ 'indent': '-1'}, { 'indent': '+1' }],
                               [{ 'color': [] }, { 'background': [] }],
                               ['link', 'image', 'video'],
                               ['clean']
                             ],
                           }}
                           className="flex-1 [&_.ql-toolbar]:border-none [&_.ql-toolbar]:border-b [&_.ql-toolbar]:border-gray-100 [&_.ql-toolbar]:bg-gray-50/50 [&_.ql-container]:border-none [&_.ql-editor]:min-h-[400px] [&_.ql-editor]:text-gray-700 font-medium"
                         />
                       </div>
                    </div>
                 </div>
              )
           ))}
        </main>
      </div>
    </div>
  );
}
