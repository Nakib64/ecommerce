import Link from 'next/link';

interface ProductAuthenticityBlockProps {
  productId: string | number;
}

export default function ProductAuthenticityBlock({ productId }: ProductAuthenticityBlockProps) {
  return (
    <div className="w-full bg-[#f8f9fa] p-8 md:p-10 flex flex-col gap-3 rounded-2xl mb-16 md:mb-24 border border-gray-100">
      <div className="flex items-center gap-4">
        <div className="w-12 h-px bg-gray-300" />
        <p className="text-[11px] font-black text-gray-400 uppercase tracking-[0.3em]">Authenticity Guaranteed</p>
      </div>
      <p className="text-[13px] text-gray-600 leading-relaxed max-w-2xl">
        Every product is run through a rigorous multi-step authentication process by our team of expert verifiers before it reaches you. 
        SKU: <span className="font-bold text-black">{productId || 'N/A'}</span>
      </p>
      <p className="text-[12px] text-gray-500 mt-2">Shop Now on <Link href="#" className="text-black font-bold underline underline-offset-4 decoration-2 hover:decoration-black/20 transition-all">www.hypefly.co.in</Link></p>
    </div>
  );
}
