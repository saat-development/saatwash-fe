import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCatalog } from '@/hooks/useCatalog';

import CategorySidebar from '@/components/marketplace/CategorySidebar';
import MarketplaceHeader from '@/components/marketplace/MarketplaceHeader';
import ProductGrid from '@/components/marketplace/ProductGrid';

import { ArrowDownNarrowWide, ListFilter } from 'lucide-react';

type SortOption = 'default' | 'price-low' | 'price-high';

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'default', label: 'Sort by' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
];

export default function ProductList() {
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
      result = [...result].sort((a, b) => a.price - b.price);
    }
    if (sort === 'price-high') {
      result = [...result].sort((a, b) => b.price - a.price);
    }
    return result;
  }, [products, search, selectedCategory, sort]);

  const count = filteredProducts.length;

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f8fbff_0%,#f6f8fd_42%,#eef4ff_100%)] py-10 sm:py-14 lg:py-16">
      <div className="absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.16),transparent_58%)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-3 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur sm:p-4 lg:p-5">
          <div className="rounded-[1.6rem] border border-slate-200/70 bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] p-4 sm:p-6 lg:p-7">
            <MarketplaceHeader />

            {isError && (
              <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
                Couldn't load products from the server. Please try again later.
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
                {/* Quick filter chips */}
                <div className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white/90 p-3 shadow-sm">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('all')}
                    aria-pressed={selectedCategory === 'all'}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                      selectedCategory === 'all'
                        ? 'bg-[linear-gradient(135deg,#0f2f6d_0%,#2563eb_100%)] text-white shadow-md shadow-blue-200'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700'
                    }`}
                  >
                    All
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
                            ? 'bg-[linear-gradient(135deg,#0f2f6d_0%,#2563eb_100%)] text-white shadow-md shadow-blue-200'
                            : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700'
                        }`}
                      >
                        {category.name}
                      </button>
                    );
                  })}
                </div>

                {/* Toolbar: stats + sort */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/90 px-5 py-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50">
                      <ListFilter className="h-4 w-4 text-blue-700" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {isLoading
                          ? 'Loading products…'
                          : count === 1
                            ? '1 product available'
                            : `${count} products available`}
                      </p>
                      <p className="text-xs text-slate-500">Curated for your laundry setup</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="relative">
                      <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value as SortOption)}
                        className="appearance-none rounded-full border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm font-medium text-slate-700 outline-none transition hover:border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      >
                        {sortOptions.map((opt) => (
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
                  <div className="flex flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-slate-200 bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)] px-6 py-20 text-center shadow-sm">
                    <p className="text-sm text-slate-500">Loading products…</p>
                  </div>
                ) : isError ? (
                  <div className="flex flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-red-200 bg-red-50/60 px-6 py-20 text-center shadow-sm">
                    <p className="text-sm font-medium text-red-700">
                      Couldn't load products. Please try again later.
                    </p>
                  </div>
                ) : (
                  <ProductGrid products={filteredProducts} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
