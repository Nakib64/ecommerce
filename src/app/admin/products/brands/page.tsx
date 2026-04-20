"use client";

import React from 'react';
import FilterManagement from '@/components/admin/FilterManagement';
import { 
  getAdminBrands, createAdminBrand, updateAdminBrand, deleteAdminBrand 
} from '@/lib/api/admin';

export default function ProductBrandsPage() {
  return (
    <FilterManagement
      title="Product Brands"
      entityName="Brand"
      fetchFn={getAdminBrands}
      createFn={createAdminBrand}
      updateFn={updateAdminBrand}
      deleteFn={deleteAdminBrand}
      fields={[
        { key: 'name', label: 'Name', type: 'text', required: true, placeholder: 'e.g. Nike' },
        { key: 'slug', label: 'Slug', type: 'text', required: true, placeholder: 'e.g. nike' },
        { key: 'logo_url', label: 'Logo URL', type: 'url', placeholder: 'https://...' }
      ]}
    />
  );
}
