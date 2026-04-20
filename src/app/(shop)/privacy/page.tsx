"use client"
import { useGlobalSettings } from '@/hooks/useGlobalSettings';
import { POLICIES } from '@/constants/policies';

export default function PrivacyPolicyPage() {
  const { data: settings, isLoading } = useGlobalSettings();

  const data = settings?.policy_content?.privacy || POLICIES.privacy;

  if (isLoading) return null;

  return (
    <div className="flex flex-col w-full bg-white text-black font-avenir py-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 uppercase tracking-tighter">{data.title}</h1>
        <p className="text-gray-500 mb-12 text-sm md:text-base">{data.lastUpdated}</p>
        
        <div className="space-y-12 text-gray-700 leading-relaxed md:text-lg">
          {data.sections.map((section: any, index: number) => (
            <section key={index}>
              <h2 className="text-xl font-bold mb-4 uppercase tracking-widest text-black">{section.title}</h2>
              <p>{section.content}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
