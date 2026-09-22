import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCatalog } from '@/hooks/useCatalog';
import { getDisplayPrice } from '@/services/product.service';
import { useLanguage } from '@/context/LanguageContext';

import CategorySidebar from '@/components/marketplace/CategorySidebar';
import MarketplaceHeader from '@/components/marketplace/MarketplaceHeader';
import ProductGrid from '@/components/marketplace/ProductGrid';

import { ArrowDownNarrowWide, ListFilter } from 'lucide-react';

type SortOption = 'default' | 'price-low' | 'price-high';

const content = {
  en: {
    sortOptions: [
      { value: 'default' as SortOption, label: 'Sort by' },
      { value: 'price-low' as SortOption, label: 'Price: Low to High' },
      { value: 'price-high' as SortOption, label: 'Price: High to Low' },
    ],
    all: 'All',
    loadingProducts: 'Loading products…',
    oneProduct: '1 product available',
    productsAvailable: (count: number) => `${count} products available`,
    loadError: "Couldn't load products from the server. Please try again later.",
    loadErrorShort: "Couldn't load products. Please try again later.",
    offlineNotice:
      "We couldn't reach the product server, so you're viewing sample products for reference only. Prices and ordering are unavailable until the connection is restored.",
  },
  km: {
    sortOptions: [
      { value: 'default' as SortOption, label: 'តម្រៀបតាម' },
      { value: 'price-low' as SortOption, label: 'តម្លៃ៖ ទាបទៅខ្ពស់' },
      { value: 'price-high' as SortOption, label: 'តម្លៃ៖ ខ្ពស់ទៅទាប' },
    ],
    all: 'ទាំងអស់',
    loadingProducts: 'កំពុងផ្ទុកផលិតផល…',
    oneProduct: 'មានផលិតផល ១',
    productsAvailable: (count: number) => `មានផលិតផល ${count}`,
    loadError: 'មិនអាចផ្ទុកផលិតផលពីម៉ាស៊ីនមេបានទេ។ សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ។',
    loadErrorShort: 'មិនអាចផ្ទុកផលិតផលបានទេ។ សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ។',
    offlineNotice:
      'យើងមិនអាចភ្ជាប់ទៅម៉ាស៊ីនមេផលិតផលបានទេ ដូច្នេះអ្នកកំពុងមើលផលិតផលគំរូសម្រាប់យោងតែប៉ុណ្ណោះ។ តម្លៃ និងការបញ្ជាទិញមិនអាចប្រើប្រាស់បានទេ រហូតដល់ការភ្ជាប់ត្រូវបានស្តារឡើងវិញ។',
  },
};

export default function ProductList() {
  const { language } = useLanguage();
  const t = content[language];
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') ?? '');
  const [selectedCategory, setSelectedCategory] = useState<string | 'all'>('all');
  const [sort, setSort] = useState<SortOption>('default');

  const { data, isLoading, isError } = useCatalog();
  const products = data?.products ?? [];
  const categories = data?.categories ?? [];

  useEffect(() => {
    const query = searchParams.get('search') ?? '';
    setSearch(query);
    setSelectedCategory('all');
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.categoryId === selectedCategory;
      const searchText = search.toLowerCase().trim();
      const matchesSearch = product.name.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });

    if (sort === 'price-low') {
      result = [...result].sort((a, b) => getDisplayPrice(a) - getDisplayPrice(b));
    }
    if (sort === 'price-high') {
      result = [...result].sort((a, b) => getDisplayPrice(b) - getDisplayPrice(a));
    }
    return result;
  }, [products, search, selectedCategory, sort]);

  const count = filteredProducts.length;

  return (
    <section className="bg-[#f8fafc] py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MarketplaceHeader />

        {isError && (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
            {t.loadError}
          </div>
        )}

        {data?.isOffline && (
          <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm font-medium text-amber-800">
            {t.offlineNotice}
          </div>
        )}

        <div className="mt-8 flex flex-col gap-8 lg:flex-row">
          <CategorySidebar
            categories={categories}
            products={products}
            selected={selectedCategory}
            onChange={setSelectedCategory}
          />

          <div className="flex-1">
            {/* Filter chips + toolbar, combined into one row */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  aria-pressed={selectedCategory === 'all'}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                    selectedCategory === 'all'
                      ? 'border border-blue-300 bg-[linear-gradient(135deg,#eef4ff_0%,#e4edff_50%,#dbeafe_100%)] text-blue-700 shadow-sm ring-1 ring-blue-200'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700'
                  }`}
                >
                  {t.all}
                </button>
                {categories.map((category) => {
                  const isActive = selectedCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setSelectedCategory(category.id)}
                      aria-pressed={isActive}
                      className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                        isActive
                          ? 'border border-blue-300 bg-[linear-gradient(135deg,#eef4ff_0%,#e4edff_50%,#dbeafe_100%)] text-blue-700 shadow-sm ring-1 ring-blue-200'
                          : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700'
                      }`}
                    >
                      {category.name}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden items-center gap-2 text-sm text-slate-500 sm:flex">
                  <ListFilter className="h-4 w-4 text-blue-700" />
                  {isLoading
                    ? t.loadingProducts
                    : count === 1
                      ? t.oneProduct
                      : t.productsAvailable(count)}
                </span>

                <div className="relative">
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as SortOption)}
                    className="appearance-none rounded-full border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm font-medium text-slate-700 outline-none transition hover:border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    {t.sortOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ArrowDownNarrowWide className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                </div>
              </div>
            </div>

            {isLoading ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-20 text-center">
                <p className="text-sm text-slate-500">{t.loadingProducts}</p>
              </div>
            ) : isError ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-red-200 bg-red-50/60 px-6 py-20 text-center">
                <p className="text-sm font-medium text-red-700">{t.loadErrorShort}</p>
              </div>
            ) : (
              <ProductGrid products={filteredProducts} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
