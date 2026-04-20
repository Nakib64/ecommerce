import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface LogoProps {
  logoUrl?: string;
}

function LogoComponent({ logoUrl }: LogoProps) {
  return (
    <div className="flex items-center justify-center absolute left-1/2 -translate-x-1/2 lg:relative lg:left-0 lg:translate-x-0 lg:justify-start lg:w-48 z-10">
      <Link href="/" className="inline-flex items-center justify-center group">
        {logoUrl ? (
          <img src={logoUrl} alt="Logo" className="h-[45px] w-auto object-contain transition-opacity group-hover:opacity-80" />
        ) : (
          <div className="border-2 border-black px-[12px] py-[6px] pb-[4px] flex flex-col items-center justify-center bg-white group-hover:bg-gray-50 transition-colors">
            <span className="font-black text-[19px] leading-none tracking-[-0.01em]">HYPEFLY</span>
            <span className="text-[10px] font-bold tracking-[0.2em] mt-px text-[#333]">SNEAKERS</span>
          </div>
        )}
      </Link>
    </div>
  );
}

const Logo = React.memo(LogoComponent);
export default Logo;
