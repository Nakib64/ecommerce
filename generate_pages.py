import os

pages = [
    # Orders
    ("/admin/orders/pending", "Pending Orders"),
    ("/admin/orders/confirmed", "Confirmed Orders"),
    ("/admin/orders/packaging", "Packaging Orders"),
    ("/admin/orders/on-hold", "On Hold Orders"),
    ("/admin/orders/in-courier", "In Courier Orders"),
    ("/admin/orders/delivered", "Delivered Orders"),
    ("/admin/orders/cancelled", "Cancelled Orders"),
    ("/admin/orders/returned", "Returned Orders"),
    ("/admin/orders/complete", "Complete Orders"),
    ("/admin/orders/incomplete", "Incomplete Orders"),
    
    # Products
    ("/admin/products/categories", "Product Categories"),
    ("/admin/products/subcategories", "Product Subcategories"),
    ("/admin/products/childcategories", "Product Childcategories"),
    ("/admin/products/brands", "Product Brands"),
    ("/admin/products/colors", "Product Colors"),
    ("/admin/products/sizes", "Product Sizes"),
    ("/admin/products/barcode", "Product Barcodes"),
    ("/admin/products/reviews", "Product Reviews"),
    
    # Purchase
    ("/admin/purchase", "Purchase List"),
    ("/admin/purchase/new", "New Purchase"),
    
    # Settings
    ("/admin/settings/general", "General Setting"),
    ("/admin/settings/theme-color", "Theme Color Setting"),
    ("/admin/settings/social-media", "Social Media Setting"),
    ("/admin/settings/contact", "Contact Setting"),
    ("/admin/settings/notice", "Notice Setting"),
    ("/admin/settings/offer", "Offer Setting"),
    ("/admin/settings/user-message", "User Messages"),
    ("/admin/settings/shipping-charge", "Shipping Charges"),
    ("/admin/settings/order-status", "Order Status Settings"),
    ("/admin/settings/create-page", "Create Page"),
    ("/admin/settings/business", "Business Setting"),
    ("/admin/settings/checkout-content", "Checkout Content"),
    ("/admin/settings/feature-toggles", "Feature Toggles"),
    ("/admin/settings/update-permission", "Update Permissions"),
    
    # Reports
    ("/admin/reports/purchase", "Purchase Report"),
    ("/admin/reports/stock", "Stock Report"),
    ("/admin/reports/stock-alert", "Stock Alert"),
    ("/admin/reports/sales", "Sales Reports"),
    ("/admin/reports/expense", "Expense Reports"),
    ("/admin/reports/loss-profit", "Loss/Profit Report"),
    ("/admin/reports/ip-block", "IP Block Report"),
]

template = """\"use client\";

import React from 'react';

export default function {component_name}() {{
  return (
    <div className=\"space-y-6\">
      <div className=\"flex flex-col\">
        <h2 className=\"text-2xl font-black text-gray-900 tracking-tight\">{title}</h2>
        <p className=\"text-[11px] text-gray-400 font-bold uppercase tracking-widest\">Management and configuration</p>
      </div>
      
      <div className=\"bg-white rounded-2xl p-8 border border-gray-100 shadow-sm min-h-[400px] flex items-center justify-center\">
        <div className=\"text-center space-y-2\">
          <div className=\"text-gray-200\">
             <svg width=\"64\" height=\"64\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" strokeWidth=\"1\" strokeLinecap=\"round\" strokeLinejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" ry=\"2\"></rect><line x1=\"3\" y1=\"9\" x2=\"21\" y2=\"9\"></line><line x1=\"9\" y1=\"21\" x2=\"9\" y2=\"9\"></line></svg>
          </div>
          <p className=\"text-gray-400 font-medium text-sm italic\">This module is under development.</p>
        </div>
      </div>
    </div>
  );
}}
"""

base_dir = "e:/Web Dev/test/ecommerce/src/app"

for path, title in pages:
    full_path = base_dir + path
    os.makedirs(full_path, exist_ok=True)
    
    # Create component name from title (e.g., "Pending Orders" -> "PendingOrdersPage")
    component_name = title.replace(" ", "") + "Page"
    
    file_content = template.format(component_name=component_name, title=title)
    
    with open(os.path.join(full_path, "page.tsx"), "w", encoding="utf-8") as f:
        f.write(file_content)
    print(f"Created {path}/page.tsx")
