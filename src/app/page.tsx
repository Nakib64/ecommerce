import Hero from '@/components/Hero';
import SpotlightSlider from '@/components/SpotlightSlider';
import CategorySlider from '@/components/CategorySlider';
import ProductSlider from '@/components/ProductSlider';
import PromoBanner from '@/components/PromoBanner';
import BrandSlider from '@/components/BrandSlider';
import FAQSection from '@/components/FAQSection';

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden pb-[80px]">
      <div className="w-full">
        {/* This makes the hero slightly recessed as in some layouts, or full width */}
        <Hero />
      </div>

      <SpotlightSlider />
      
      <ProductSlider title="SNEAKERS" />
      <CategorySlider />
      <PromoBanner image="/image_after_category.webp" />
      <div className="pt-20"></div> {/* Spacer */}
      <BrandSlider />
      <div className="pt-10"></div> {/* Spacer */}
      <ProductSlider title="APPAREL" />
      <PromoBanner image="/image_after_category2.webp" />
      <div className="pt-10"></div> {/* Spacer */}
      <ProductSlider title="ACCESSORIES" />
      <FAQSection />
    </div>
  );
}
