import Link from 'next/link';

interface ProductBreadcrumbsProps {
  category?: string;
  productName: string;
}

export default function ProductBreadcrumbs({ category, productName }: ProductBreadcrumbsProps) {
  return (
    <div className="text-[10px] md:text-[11px] tracking-widest text-gray-500 mb-8 md:mb-12 uppercase flex items-center gap-3">
      <Link href="/" className="hover:text-black transition-colors">Home</Link>
      <span className="text-gray-300">/</span>
      <Link href={`/collections/${category}`} className="hover:text-black transition-colors capitalize">{category}</Link>
      <span className="text-gray-300">/</span>
      <span className="text-black font-bold">{productName}</span>
    </div>
  );
}
