"use client";

import { useGlobalSettings } from '@/hooks/useGlobalSettings';
import { POLICIES } from '@/constants/policies';
import Image from 'next/image';

export default function AboutPage() {
  const { data: settings, isLoading } = useGlobalSettings();

  const data = settings?.policy_content?.about || POLICIES.about;

  if (isLoading) return null;

  return (
    <div className="flex flex-col w-full bg-white text-black font-avenir">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] w-full flex items-center justify-center overflow-hidden">
        <Image 
          src="/about_hero.png" 
          alt="About HypeFly" 
          fill 
          className="object-cover brightness-50"
          priority
        />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tighter uppercase">
            {data.heroTitle}
          </h1>
          <p className="text-lg md:text-xl text-gray-200 font-medium">
            {data.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 uppercase tracking-tight">{data.storyTitle}</h2>
            <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
              {data.storyParagraphs.map((p: string, i: number) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 shadow-2xl">
            <Image 
              src="/image_after_category.webp" 
              alt="HypeFly Collection" 
              fill 
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="bg-[#f8f8f8] py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center uppercase tracking-tight">{data.advantageTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {data.advantages.map((item: any, index: number) => (
              <div key={index} className="bg-white p-10 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                <div className="text-3xl mb-6 text-[#00603b]">{item.icon}</div>
                <h3 className="text-xl font-bold mb-4 uppercase tracking-wide">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 uppercase tracking-tight">{data.ctaTitle}</h2>
        <p className="text-xl text-gray-700 mb-12 leading-relaxed">
          {data.ctaDesc}
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          <button className="bg-black text-white px-10 py-4 rounded-full font-bold hover:bg-gray-800 transition-colors uppercase tracking-widest text-sm">
            {data.ctaPrimary}
          </button>
          <button className="border-2 border-black text-black px-10 py-4 rounded-full font-bold hover:bg-black hover:text-white transition-all uppercase tracking-widest text-sm">
            {data.ctaSecondary}
          </button>
        </div>
      </section>
    </div>
  );
}
