import Link from 'next/link';
import Image from 'next/image';

interface CollectionHeaderProps {
  banner: string;
  slug: string;
  homeLabel: string;
}

export default function CollectionHeader({ banner, slug, homeLabel }: CollectionHeaderProps) {
  return (
    <>
      {/* Banner Section */}
      <div className="w-full relative h-[250px] md:h-[550px] bg-[#f9f9f9] overflow-hidden group">
        <Image 
          src={banner} 
          alt={slug} 
          fill 
          className="object-cover object-center group-hover:scale-105 transition-transform duration-10000"
          priority
        />
        <div className="absolute inset-0 bg-black/5" />
      </div>

      <div className="max-w-[1600px] mx-auto px-4 md:px-8 xl:px-12 pt-12">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-[10px] md:text-[11px] text-gray-400 uppercase tracking-widest mb-10">
          <Link href="/" className="hover:text-black transition-colors">{homeLabel}</Link>
          <span className="text-gray-300">/</span>
          <span className="text-black font-bold capitalize">{slug}</span>
        </div>
      </div>
    </>
  );
}
