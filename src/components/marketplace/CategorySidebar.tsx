import type { ComponentType } from 'react';
import type { Product, ProductCategory } from '@/types/product';
import { LayoutGrid, WashingMachine, CircuitBoard, Boxes } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const content = {
  en: {
    browse: 'Browse',
    category: 'Product Category',
    allProducts: 'All Products',
  },
  km: {
    browse: 'រកមើល',
    category: 'ប្រភេទផលិតផល',
    allProducts: 'ផលិតផលទាំងអស់',
  },
};

interface Props {
  categories: ProductCategory[];
  products: Product[];
  selected: string | 'all';
  onChange: (value: string | 'all') => void;
}

const CATEGORY_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  washing: WashingMachine,
  board: CircuitBoard,
};

function getCategoryIcon(name: string) {
  const key = Object.keys(CATEGORY_ICONS).find((keyword) => name.toLowerCase().includes(keyword));
  return key ? CATEGORY_ICONS[key] : Boxes;
}

export default function CategorySidebar({ categories, products, selected, onChange }: Props) {
  const { language } = useLanguage();
  const t = content[language];
  const getCount = (value: string | 'all') =>
    value === 'all'
      ? products.length
      : products.filter((product) => product.categoryId === value).length;

  return (
    <aside className="w-full rounded-[1.5rem] border border-slate-200 bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)] p-4 shadow-sm lg:w-64">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-blue-700">
          {t.browse}
        </p>

        <h2 className="mt-1 text-lg font-bold text-slate-900">{t.category}</h2>
      </div>

      <div className="flex flex-col gap-2">
        {/* All Products */}
        <button
          type="button"
          onClick={() => onChange('all')}
          aria-pressed={selected === 'all'}
          className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-all ${
            selected === 'all'
              ? 'border border-blue-300 bg-[linear-gradient(135deg,#eef4ff_0%,#e4edff_50%,#dbeafe_100%)] text-blue-700 shadow-sm ring-1 ring-blue-200'
              : 'bg-white text-slate-700 ring-1 ring-slate-100 hover:bg-slate-50 hover:text-blue-700'
          }`}
        >
          <span className="flex items-center gap-3">
            <LayoutGrid
              className={`h-5 w-5 shrink-0 ${
                selected === 'all' ? 'text-blue-700' : 'text-blue-600'
              }`}
            />
            {t.allProducts}
          </span>

          <span
            className={`rounded-full px-2 py-0.5 text-xs font-bold ${
              selected === 'all' ? 'bg-white/70 text-blue-700' : 'bg-slate-100 text-slate-500'
            }`}
          >
            {getCount('all')}
          </span>
        </button>

        {/* Categories */}
        {categories.map((category) => {
          const isActive = selected === category.id;
          const Icon = getCategoryIcon(category.name);

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onChange(category.id)}
              aria-pressed={isActive}
              className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-all ${
                isActive
                  ? 'border border-blue-300 bg-[linear-gradient(135deg,#eef4ff_0%,#e4edff_50%,#dbeafe_100%)] text-blue-700 shadow-sm ring-1 ring-blue-200'
                  : 'bg-white text-slate-700 ring-1 ring-slate-100 hover:bg-slate-50 hover:text-blue-700'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon
                  className={`h-5 w-5 shrink-0 ${isActive ? 'text-blue-700' : 'text-blue-600'}`}
                />
                {category.name}
              </span>

              <span
                className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                  isActive ? 'bg-white/70 text-blue-700' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {getCount(category.id)}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
