"use client";

import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2, X, Image as ImageIcon } from 'lucide-react';
import AdminTable from './AdminTable';
import { toast } from 'sonner';
import { uploadImage } from '@/lib/api';

interface FilterEntity {
  id: number;
  name?: string;
  slug?: string;
  value?: string;
  logo_url?: string;
}

interface FilterManagementProps {
  title: string;
  entityName: string;
  fetchFn: () => Promise<FilterEntity[]>;
  createFn: (data: any) => Promise<any>;
  updateFn: (id: number, data: any) => Promise<any>;
  deleteFn: (id: number) => Promise<void>;
  fields: {
    key: string;
    label: string;
    type: 'text' | 'url' | 'image';
    required?: boolean;
    placeholder?: string;
  }[];
}

export default function FilterManagement({
  title,
  entityName,
  fetchFn,
  createFn,
  updateFn,
  deleteFn,
  fields
}: FilterManagementProps) {
  const [entities, setEntities] = useState<FilterEntity[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntity, setEditingEntity] = useState<FilterEntity | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchFn();
      setEntities(data);
    } catch (error) {
      console.error(`Failed to fetch ${entityName}:`, error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingEntity) {
        await updateFn(editingEntity.id, formData);
      } else {
        await createFn(formData);
      }
      setIsModalOpen(false);
      setEditingEntity(null);
      setFormData({});
      loadData();
    } catch (error) {
      alert(`Failed to save ${entityName}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm(`Are you sure you want to delete this ${entityName}?`)) {
      try {
        await deleteFn(id);
        setEntities(entities.filter(e => e.id !== id));
      } catch (error) {
        alert(`Failed to delete ${entityName}`);
      }
    }
  };

  const openEdit = (entity: FilterEntity) => {
    setEditingEntity(entity);
    setFormData(entity);
    setIsModalOpen(true);
  };

  const filteredEntities = entities.filter(e => {
    const val = (e.name || e.value || '').toLowerCase();
    return val.includes(search.toLowerCase());
  });

  const columns = [
    {
      header: 'ID',
      accessor: (e: FilterEntity) => <span className="text-gray-400 font-mono text-[10px]">#{e.id}</span>
    },
    ...fields.map(f => ({
      header: f.label,
      accessor: (e: FilterEntity) => (
        <span className="text-[13px] font-medium text-gray-900">
          {f.type === 'url' && e[f.key as keyof FilterEntity] ? (
            <img src={e[f.key as keyof FilterEntity] as string} alt="" className="w-8 h-8 rounded border border-gray-100 object-contain p-1" />
          ) : (
            (e[f.key as keyof FilterEntity] as string) || '-'
          )}
        </span>
      )
    })),
    {
      header: 'Actions',
      className: 'text-right',
      accessor: (e: FilterEntity) => (
        <div className="flex items-center justify-end gap-2 pr-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => openEdit(e)}
            className="p-1.5 hover:bg-indigo-50 hover:text-indigo-600 rounded-md transition-colors text-gray-400"
          >
            <Edit size={14} />
          </button>
          <button 
            onClick={() => handleDelete(e.id)}
            className="p-1.5 hover:bg-red-50 hover:text-red-600 rounded-md transition-colors text-gray-400"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-gray-900 tracking-tight uppercase italic">{title}</h2>
          <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mt-1">Manage store {entityName.toLowerCase()} types</p>
        </div>
        <button 
          onClick={() => { setEditingEntity(null); setFormData({}); setIsModalOpen(true); }}
          className="flex items-center gap-2 px-4 py-2 bg-black text-white text-xs font-bold rounded-lg hover:bg-gray-800 transition-all shadow-lg active:scale-95"
        >
          <Plus size={16} /> Add {entityName}
        </button>
      </div>

      <div className="relative group w-full md:w-80">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-black transition-colors">
          <Search size={15} />
        </div>
        <input 
          type="text" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={`Search ${entityName.toLowerCase()}...`} 
          className="h-10 w-full bg-white border border-gray-100 rounded-lg px-9 text-[12px] focus:outline-none focus:ring-2 focus:ring-black/5 transition-all shadow-xs"
        />
      </div>

      <AdminTable 
        data={filteredEntities} 
        columns={columns as any} 
        isLoading={loading} 
      />

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-black uppercase tracking-widest text-sm">
                {editingEntity ? 'Edit' : 'New'} {entityName}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {fields.map(f => (
                <div key={f.key} className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-[0.1em] text-gray-400">{f.label}</label>
                  {f.type === 'image' ? (
                    <div className="flex items-center gap-4">
                      {formData[f.key] ? (
                        <div className="relative group/preview shrink-0">
                          <img src={formData[f.key]} alt="Preview" className="w-16 h-16 rounded-xl object-cover border border-gray-100" />
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, [f.key]: '' })}
                            className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover/preview:opacity-100 transition-opacity drop-shadow-md"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ) : (
                         <div className="w-16 h-16 rounded-xl border border-dashed border-gray-300 flex items-center justify-center shrink-0 bg-gray-50/50">
                            <ImageIcon size={20} className="text-gray-400" />
                         </div>
                      )}
                      
                      <div className="flex-1">
                        <label className="cursor-pointer flex items-center justify-center gap-2 w-full h-11 bg-white border border-gray-200 hover:border-black hover:bg-gray-50 rounded-xl px-4 text-[11px] font-bold tracking-widest uppercase transition-all shadow-sm">
                          <input 
                            type="file" 
                            className="hidden" 
                            accept="image/*"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              toast.loading('Uploading...', { id: 'upload-entity-img' });
                              try {
                                const { url } = await uploadImage(file);
                                setFormData({ ...formData, [f.key]: url });
                                toast.success('Upload complete', { id: 'upload-entity-img' });
                              } catch (err) {
                                toast.error('Upload failed', { id: 'upload-entity-img' });
                              }
                            }}
                          />
                          Upload Image
                        </label>
                      </div>
                    </div>
                  ) : (
                  <input 
                    type={f.type}
                    value={formData[f.key] || ''}
                    onChange={(e) => setFormData({ ...formData, [f.key]: e.target.value })}
                    placeholder={f.placeholder}
                    required={f.required}
                    className="w-full h-11 bg-gray-50/50 border border-gray-100 rounded-xl px-4 text-xs focus:bg-white focus:ring-2 focus:ring-black/5 focus:border-black transition-all outline-none"
                  />
                  )}
                </div>
              ))}
              <div className="pt-4 flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 h-12 text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={submitting}
                  className="flex-1 h-12 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-gray-800 transition-all shadow-xl disabled:opacity-50"
                >
                  {submitting ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
