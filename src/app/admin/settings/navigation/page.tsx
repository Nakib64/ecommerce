"use client";

import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  getNavLinks, 
  createNavigationLink, 
  updateNavigationLink, 
  deleteNavigationLink 
} from '@/lib/api/content';
import { NavigationItem } from '@/types';
import { 
  Plus, 
  Pencil, 
  Trash2, 
  ChevronDown, 
  ChevronRight, 
  MoveUp, 
  MoveDown,
  Link as LinkIcon,
  Type,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { toast } from 'sonner';

export default function AdminNavigationPage() {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<NavigationItem | null>(null);
  const [expandedParents, setExpandedParents] = useState<Set<number>>(new Set());

  // Form State
  const [formData, setFormData] = useState({
    label: '',
    href: '',
    is_bold: false,
    is_red: false,
    parent_id: undefined as number | undefined,
    display_order: 0
  });

  const { data: navigation = [], isLoading } = useQuery({
    queryKey: ['navigation'],
    queryFn: getNavLinks
  });

  const createMutation = useMutation({
    mutationFn: createNavigationLink,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['navigation'] });
      toast.success('Link created successfully');
      closeModal();
    },
    onError: () => toast.error('Failed to create link')
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => updateNavigationLink(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['navigation'] });
      toast.success('Link updated successfully');
      closeModal();
    },
    onError: () => toast.error('Failed to update link')
  });

  const deleteMutation = useMutation({
    mutationFn: deleteNavigationLink,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['navigation'] });
      toast.success('Link deleted');
    },
    onError: () => toast.error('Failed to delete link')
  });

  const openModal = (item?: NavigationItem, parentId?: number) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        label: item.label,
        href: item.href || '',
        is_bold: item.is_bold || false,
        is_red: item.is_red || false,
        parent_id: item.parent_id,
        display_order: item.display_order || 0
      });
    } else {
      setEditingItem(null);
      setFormData({
        label: '',
        href: '',
        is_bold: false,
        is_red: false,
        parent_id: parentId,
        display_order: navigation.length
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      updateMutation.mutate({ id: editingItem.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const toggleExpand = (id: number) => {
    const next = new Set(expandedParents);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpandedParents(next);
  };

  const renderItem = (item: NavigationItem, isChild = false) => {
    const isExpanded = expandedParents.has(item.id);
    const hasChildren = item.children && item.children.length > 0;

    return (
      <div key={item.id} className={`${isChild ? 'ml-8 mt-2' : 'mt-4'}`}>
        <div className={`flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-all group ${item.is_bold ? 'font-bold' : ''}`}>
          <div className="flex items-center gap-4">
            {!isChild && hasChildren && (
              <button onClick={() => toggleExpand(item.id)} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
              </button>
            )}
            <div className={`p-2 rounded-lg ${isChild ? 'bg-blue-50 text-blue-600' : 'bg-gray-50 text-gray-600'}`}>
              <Type size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className={`text-[15px] ${item.is_red ? 'text-red-500' : 'text-gray-900'}`}>{item.label}</span>
                {item.is_bold && <span className="px-1.5 py-0.5 bg-gray-100 text-[10px] font-bold rounded uppercase tracking-wider">Bold</span>}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-0.5 font-medium">
                <LinkIcon size={12} />
                <span>{item.href || 'No link (Section only)'}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            {!isChild && (
              <button 
                onClick={() => openModal(undefined, item.id)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Add Sub-item"
              >
                <Plus size={18} />
              </button>
            )}
            <button 
              onClick={() => openModal(item)}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Pencil size={18} />
            </button>
            <button 
              onClick={() => window.confirm('Delete this item?') && deleteMutation.mutate(item.id)}
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        {isExpanded && hasChildren && (
          <div className="border-l-2 border-gray-100 ml-4 pl-2 mb-4">
            {item.children?.map(child => renderItem(child, true))}
          </div>
        )}
      </div>
    );
  };

  if (isLoading) return <div className="p-8 animate-pulse">Loading navigation...</div>;

  const rootItems = navigation.filter((item: any) => !item.parent_id);

  return (
    <div className="p-8 max-w-5xl mx-auto font-avenir">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-gray-900 uppercase">Navbar Links</h1>
          <p className="text-gray-500 mt-1 font-medium">Manage your site's navigation hierarchy and categories.</p>
        </div>
        <button 
          onClick={() => openModal()}
          className="bg-black text-white px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-gray-800 transition-all shadow-lg hover:shadow-black/20"
        >
          <Plus size={20} />
          Add Main Section
        </button>
      </div>

      <div className="space-y-4">
        {rootItems.length > 0 ? (
          rootItems.map((item: any) => renderItem(item))
        ) : (
          <div className="p-12 border-2 border-dashed border-gray-200 rounded-2xl text-center text-gray-500 font-medium">
            No navigation items yet. Start by adding a main section.
          </div>
        )}
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in slide-in-from-bottom-8 duration-300">
            <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <h2 className="text-xl font-black uppercase tracking-tight">
                {editingItem ? 'Edit Link' : 'Add Link'}
              </h2>
              <button onClick={closeModal} className="text-gray-400 hover:text-black transition-colors">
                <Plus size={24} className="rotate-45" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-gray-400">Label</label>
                <input 
                  type="text" 
                  value={formData.label}
                  onChange={e => setFormData({ ...formData, label: e.target.value })}
                  placeholder="e.g. SNEAKERS"
                  className="w-full bg-gray-50 border-none rounded-xl p-4 text-[15px] focus:ring-2 focus:ring-black transition-all outline-none"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-gray-400">URL / Slug</label>
                <div className="relative">
                  <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input 
                    type="text" 
                    value={formData.href}
                    onChange={e => setFormData({ ...formData, href: e.target.value })}
                    placeholder="e.g. /collections/sneakers"
                    className="w-full bg-gray-50 border-none rounded-xl p-4 pl-12 text-[15px] focus:ring-2 focus:ring-black transition-all outline-none"
                  />
                </div>
                <p className="text-[11px] text-gray-400 font-medium">Leave empty for main sections that only serve as dropdown parents.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <label className={`flex items-center gap-3 p-4 rounded-xl border transition-all cursor-pointer ${formData.is_bold ? 'bg-black text-white border-black' : 'bg-gray-50 border-transparent hover:border-gray-200'}`}>
                  <input 
                    type="checkbox" 
                    checked={formData.is_bold}
                    onChange={e => setFormData({ ...formData, is_bold: e.target.checked })}
                    className="hidden"
                  />
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${formData.is_bold ? 'bg-white border-white' : 'bg-white border-gray-300'}`}>
                    {formData.is_bold && <CheckCircle2 size={14} className="text-black" />}
                  </div>
                  <span className="text-sm font-bold uppercase tracking-tight">Bold Text</span>
                </label>

                <label className={`flex items-center gap-3 p-4 rounded-xl border transition-all cursor-pointer ${formData.is_red ? 'bg-red-500 text-white border-red-500' : 'bg-gray-50 border-transparent hover:border-gray-200'}`}>
                  <input 
                    type="checkbox" 
                    checked={formData.is_red}
                    onChange={e => setFormData({ ...formData, is_red: e.target.checked })}
                    className="hidden"
                  />
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${formData.is_red ? 'bg-white border-white' : 'bg-white border-gray-300'}`}>
                    {formData.is_red && <CheckCircle2 size={14} className="text-red-500" />}
                  </div>
                  <span className="text-sm font-bold uppercase tracking-tight">Red Text</span>
                </label>
              </div>

              <div className="space-y-4 pt-4">
                <button 
                  type="submit"
                  disabled={createMutation.isPending || updateMutation.isPending}
                  className="w-full bg-black text-white py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-gray-800 transition-all disabled:opacity-50"
                >
                  {createMutation.isPending || updateMutation.isPending ? 'Saving...' : 'Save Changes'}
                </button>
                <button 
                  type="button"
                  onClick={closeModal}
                  className="w-full bg-gray-100 text-gray-600 py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-gray-200 transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
