import React, { useMemo } from 'react';
import Link from 'next/link';
import ProductCard from './ProductCard';

function ProductSliderComponent({ 
  title, 
  products, 
  viewAllLink = "/collections/all",
  viewAllLabel = "View All"
}: { 
  title: string; 
  products?: any[]; 
  viewAllLink?: string;
  viewAllLabel?: string;
}) {
  const displayProducts = useMemo(() => products || Array(10).fill(null).map((_, i) => {
    const isSale = Math.random() > 0.5;
    const imageNum = (i % 4) + 1; 
    return {
      title: `Premium Shoe Model Name Placeholder ${i + 1}`,
      price: `₹${(Math.random() * 5000 + 8000).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`,
      originalPrice: isSale ? `₹${(Math.random() * 5000 + 13000).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}` : undefined,
      isSale: isSale,
      subcategory: Math.random() > 0.7 ? ["featured"] : [],
      image: `/products/product${imageNum}.png`,
      slug: `placeholder-product-${i + 1}`,
      categoryName: "sneakers"
    };
  }), [products]);

  const renderedProducts = useMemo(() => displayProducts.map((product, idx) => (
    <div key={idx} className="w-full ">
      <ProductCard 
        {...product} 
        categoryName={product.categoryName || (product.collections?.[0]?.collection?.slug) || "sneakers"} 
      />
    </div>
  )), [displayProducts]);

  return (
    <section className="w-full py-[40px] md:py-[50px]">
      {/* Title block with flanking lines */}
      <div className="flex items-center justify-center mb-10 overflow-hidden w-full px-4 md:px-8 xl:px-[5vw]">
        <div className="h-px bg-gray-300 w-full"></div>
        <h2 className="text-[20px] md:text-[24px] font-semibold tracking-[0.05em] uppercase px-5 md:px-8 whitespace-nowrap text-[#333]">
          {title}
        </h2>
        <div className="h-px bg-gray-300 w-full"></div>
      </div>

      <div className="w-full px-4 md:px-8 xl:px-[5vw]">
        {/* Grid logic matching Hypefly precisely: 5 columns desktop */}
        <div className=" pb-[20px] gap-4 grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 md:gap-x-6 md:gap-y-[60px] md:overflow-visible">
          {renderedProducts}
        </div>

        <div className="mt-[50px] flex justify-center">
          <Link href={viewAllLink} className="bg-[#222] text-white font-medium text-[14px] px-[32px] py-[12px] rounded-[6px] hover:bg-black transition-all">
            {viewAllLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

const ProductSlider = React.memo(ProductSliderComponent);
export default ProductSlider;
