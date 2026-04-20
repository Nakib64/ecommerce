"use client"
import { useGlobalSettings } from '@/hooks/useGlobalSettings';
import { POLICIES } from '@/constants/policies';
import Image from 'next/image';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
  const { data: settings, isLoading } = useGlobalSettings();

  const data = settings?.policy_content?.contact || POLICIES.contact;

  if (isLoading) return null;

  return (
    <div className="flex flex-col w-full bg-white text-black font-avenir">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] w-full flex items-center justify-center overflow-hidden">
        <Image
          src="/contact_hero.png" 
          alt="Contact HypeFly" 
          fill 
          className="object-cover brightness-50"
          priority
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tighter uppercase">
            {data.heroTitle}
          </h1>
          <p className="text-lg md:text-xl text-gray-200 font-medium">
            {data.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Left: Contact Info */}
          <div>
            <h2 className="text-3xl font-bold mb-10 uppercase tracking-tight">Contact Information</h2>
            <div className="space-y-10">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold uppercase mb-2">Email Us</h3>
                  <p className="text-gray-600 text-lg">{data.details.email}</p>
                  <p className="text-gray-400 text-sm mt-1">We typically reply within 24 hours.</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold uppercase mb-2">Call Us</h3>
                  <p className="text-gray-600 text-lg">{data.details.phone}</p>
                  <p className="text-gray-400 text-sm mt-1">Mon - Sat: 10:00 AM - 7:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold uppercase mb-2">Our Office</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    {data.details.address}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-[#f8f8f8] p-8 md:p-12 rounded-2xl border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold mb-8 uppercase tracking-tight">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Full Name</label>
                  <input type="text" className="w-full bg-white border border-gray-200 p-4 outline-none focus:border-black transition-colors rounded-lg" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email Address</label>
                  <input type="email" className="w-full bg-white border border-gray-200 p-4 outline-none focus:border-black transition-colors rounded-lg" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Subject</label>
                <input type="text" className="w-full bg-white border border-gray-200 p-4 outline-none focus:border-black transition-colors rounded-lg" placeholder="Inquiry about product..." />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Message</label>
                <textarea rows={5} className="w-full bg-white border border-gray-200 p-4 outline-none focus:border-black transition-colors rounded-lg resize-none" placeholder="Tell us more..."></textarea>
              </div>
              <button className="w-full bg-black text-white py-4 rounded-full font-bold hover:bg-gray-800 transition-colors uppercase tracking-widest text-sm mt-4">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
