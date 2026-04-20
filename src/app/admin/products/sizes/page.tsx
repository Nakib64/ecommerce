"use client";

import React from 'react';
import FilterManagement from '@/components/admin/FilterManagement';
import { 
  getAdminSizes, createAdminSize, updateAdminSize, deleteAdminSize 
} from '@/lib/api/admin';

export default function ProductSizesPage() {
  return (
    <FilterManagement
      title="Product Sizes"
      entityName="Size"
      fetchFn={getAdminSizes}
      createFn={createAdminSize}
      updateFn={updateAdminSize}
      deleteFn={deleteAdminSize}
      fields={[
        { key: 'value', label: 'Size Value', type: 'text', required: true, placeholder: 'e.g. 9 or XL' }
      ]}
    />
  );
}
