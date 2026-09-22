import type { Product } from '@/types/product';
import ProductCard from './ProductCard';
import { PackageSearch } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const content = {
  en: {
    title: 'No products found',
    description: 'Try changing your search or category to explore more options.',
  },
  km: {
    title: 'រកមិនឃើញផលិតផលទេ',
    description: 'សូមផ្លាស់ប្តូរការស្វែងរក ឬប្រភេទផលិតផល ដើម្បីមើលជម្រើសបន្ថែម។',
  },
};

interface Props {
  products: Product[];
}

export default function ProductGrid({ products }: Props) {
  const { language } = useLanguage();
  const t = content[language];

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-slate-200 bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)] px-6 py-20 text-center shadow-sm">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
          <PackageSearch className="h-8 w-8 text-blue-600" />
        </div>
        <h3 className="mt-5 text-lg font-semibold text-slate-900">{t.title}</h3>
        <p className="mt-2 max-w-sm text-sm text-slate-500">{t.description}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
