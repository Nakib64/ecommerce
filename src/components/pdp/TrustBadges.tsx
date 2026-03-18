import React from 'react';
import Link from 'next/link';

export default function TrustBadges() {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 font-avenir mb-8">
      
      {/* Box 1: Trust */}
      <div className="bg-black text-white p-6 md:p-8 flex flex-col gap-3 rounded-sm">
        <div className="flex items-center gap-2">
          <span className="text-[16px] transform rotate-90 opacity-90">⟳</span>
          <h3 className="font-bold text-[14px] md:text-[15px]">Trust</h3>
        </div>
        <p className="text-[11px] leading-relaxed text-gray-300">
          Explore the community of more than 40,000 individuals, showcasing our dedication to superior service and customer contentment.
        </p>
        <Link href="#" className="text-[11px] underline text-gray-400 hover:text-white transition-colors mt-auto w-fit">Know More</Link>
      </div>

      {/* Box 2: Secure Payments */}
      <div className="bg-black text-white p-6 md:p-8 flex flex-col gap-3 rounded-sm">
        <div className="flex items-center gap-2">
          <span className="text-[16px] opacity-90">🔒</span>
          <h3 className="font-bold text-[14px] md:text-[15px]">Secure payments & EMI</h3>
        </div>
        <p className="text-[11px] leading-relaxed text-gray-300">
          We offer a secure payment gateway & zero interest EMI to ensure the safety of your transactions.
        </p>
      </div>

      {/* Box 3: Legitimacy */}
      <div className="bg-black text-white p-6 md:p-8 flex flex-col gap-3 rounded-sm">
        <div className="flex items-center gap-2">
          <span className="text-[16px] opacity-90">✓</span>
          <h3 className="font-bold text-[14px] md:text-[15px]">Legitimacy</h3>
        </div>
        <p className="text-[11px] leading-relaxed text-gray-300">
          Shop on Hypefly with assurance, as each purchase undergoes a 7-step verification process.
        </p>
        <Link href="#" className="text-[11px] underline text-gray-400 hover:text-white transition-colors mt-auto w-fit">Know More</Link>
      </div>

    </div>
  );
}
