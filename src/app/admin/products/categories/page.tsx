"use client";

import React from 'react';
import FilterManagement from '@/components/admin/FilterManagement';
import { 
  getAdminCategories, createAdminCategory, updateAdminCategory, deleteAdminCategory 
} from '@/lib/api/admin';

export default function ProductCategoriesPage() {
  return (
    <FilterManagement
      title="Product Categories"
      entityName="Category"
      fetchFn={getAdminCategories}
      createFn={createAdminCategory}
      updateFn={updateAdminCategory}
      deleteFn={deleteAdminCategory}
      fields={[
        { key: 'name', label: 'Name', type: 'text', required: true, placeholder: 'e.g. Running Shoes' },
        { key: 'slug', label: 'Slug', type: 'text', required: true, placeholder: 'e.g. running-shoes' },
        { key: 'image', label: 'Image URL', type: 'image' }
      ]}
    />
  );
}
