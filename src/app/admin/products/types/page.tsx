"use client";

import React from 'react';
import FilterManagement from '@/components/admin/FilterManagement';
import { 
  getAdminTypes, createAdminType, updateAdminType, deleteAdminType 
} from '@/lib/api/admin';

export default function ProductTypesPage() {
  return (
    <FilterManagement
      title="Product Types"
      entityName="Type"
      fetchFn={getAdminTypes}
      createFn={createAdminType}
      updateFn={updateAdminType}
      deleteFn={deleteAdminType}
      fields={[
        { key: 'name', label: 'Name', type: 'text', required: true, placeholder: 'e.g. Lifestyle' },
        { key: 'slug', label: 'Slug', type: 'text', required: true, placeholder: 'e.g. lifestyle' }
      ]}
    />
  );
}
