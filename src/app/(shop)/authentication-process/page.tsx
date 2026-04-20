"use client";

import { useGlobalSettings } from '@/hooks/useGlobalSettings';
import { POLICIES } from '@/constants/policies';
import Image from 'next/image';
import { Award, CheckCircle, Search, Shield } from 'lucide-react';

export default function AuthenticationPage() {
  const { data: settings, isLoading } = useGlobalSettings();

  const data = settings?.policy_content?.authProcess || POLICIES['authentication-process'];

  if (isLoading) return null;

  const icons = [<Search key="0" className="w-8 h-8" />, <Shield key="1" className="w-8 h-8" />, <CheckCircle key="2" className="w-8 h-8" />, <Award key="3" className="w-8 h-8" />];

  return (
    <div className="flex flex-col w-full bg-white text-black font-avenir">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] w-full flex items-center justify-center overflow-hidden">
        <Image
          src="/auth_process_hero.png" 
          alt="Authentication Process HypeFly" 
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

      {/* Intro Section */}
      <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8 uppercase tracking-tight">Our Commitment</h2>
        <p className="text-xl text-gray-700 leading-relaxed">
          At HypeFly, authenticity is our foundation. We understand the importance of trust when investing in premium sneakers and streetwear. That's why every single item on our platform undergoes a comprehensive inspection by our team of world-class authenticators.
        </p>
      </section>

      {/* Steps Section */}
      <section className="bg-[#f8f8f8] py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-bold mb-16 text-center uppercase tracking-widest">Our Verification Process</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {data.steps.map((step: any, index: number) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                <div className="text-black mb-6">{icons[index % icons.length]}</div>
                <h4 className="text-lg font-bold mb-4 uppercase tracking-tight">{step.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{step.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team/Expertise Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl">
               <Image 
                  src="/image_after_category2.webp" 
                  alt="Authenticators at work" 
                  fill 
                  className="object-cover"
               />
            </div>
            <div>
               <h2 className="text-3xl font-bold mb-8 uppercase tracking-tight">Expert Verification</h2>
               <div className="space-y-6 text-gray-700 leading-relaxed lg:text-lg">
                  <p>
                     Our authenticators have years of experience and deep knowledge of manufacturing processes from brands like Nike, Jordan, Yeezy, and luxury labels.
                  </p>
                  <p>
                     We stay ahead of the curve by constantly researching new releases and common fake patterns. When you buy from HypeFly, you're leveraging our expertise to ensure your collection is genuine.
                  </p>
               </div>
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="bg-black text-white py-20 px-6 text-center">
         <h2 className="text-3xl md:text-4xl font-bold mb-8 uppercase tracking-widest">Ready to Shop?</h2>
         <p className="max-w-2xl mx-auto text-gray-400 mb-10 text-lg">
            Experience the security of knowing every purchase is authentic.
         </p>
         <button className="bg-white text-black px-12 py-4 rounded-full font-bold hover:bg-gray-200 transition-all uppercase tracking-widest text-sm">
            Discover Originals
          </button>
      </section>
    </div>
  );
}
