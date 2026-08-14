import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import type { ProductType } from "@/types/product";
import { products } from "@/lib/mock/products";

import CategorySidebar from "@/components/marketplace/CategorySidebar";
import MarketplaceHeader from "@/components/marketplace/MarketplaceHeader";
import ProductGrid from "@/components/marketplace/ProductGrid";
import { useCartStore } from "@/store/cartStore";

import { ArrowDownNarrowWide, ListFilter, ShoppingCart } from "lucide-react";

type SortOption = "default" | "price-low" | "price-high";

const sortOptions: { value: SortOption; label: string }[] = [
    { value: "default", label: "Sort by" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
];

const QUICK_FILTERS: { label: string; value: ProductType | "all" }[] = [
    { label: "All", value: "all" },
    { label: "Washing Machines", value: "washing-machine" },
    { label: "Machine Boards", value: "machine-board" },
];

export default function ProductList() {
    const [searchParams] = useSearchParams();
    const [search, setSearch] = useState(searchParams.get("search") ?? "");
    const [selectedCategory, setSelectedCategory] = useState<ProductType | "all">("all");
    const [sort, setSort] = useState<SortOption>("default");
    const totalItems = useCartStore((state) =>
        state.items.reduce((total, item) => total + item.quantity, 0)
    );

    useEffect(() => {
        const query = searchParams.get("search") ?? "";
        setSearch(query);
        setSelectedCategory("all");
    }, [searchParams]);

    const filteredProducts = useMemo(() => {
        let result = products.filter((product) => {
            const matchesCategory =
                selectedCategory === "all" || product.type === selectedCategory;
            const searchText = search.toLowerCase().trim();
            const matchesSearch =
                product.name.toLowerCase().includes(searchText) ||
                product.description.toLowerCase().includes(searchText) ||
                product.brand?.toLowerCase().includes(searchText);

            return matchesCategory && matchesSearch;
        });

        if (sort === "price-low") {
            result = [...result].sort((a, b) => a.price - b.price);
        }
        if (sort === "price-high") {
            result = [...result].sort((a, b) => b.price - a.price);
        }
        return result;
    }, [search, selectedCategory, sort]);

    const count = filteredProducts.length;

    return (
        <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f8fbff_0%,#f6f8fd_42%,#eef4ff_100%)] py-10 sm:py-14 lg:py-16">
            <div className="absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.16),transparent_58%)]" />
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-3 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur sm:p-4 lg:p-5">
                    <div className="rounded-[1.6rem] border border-slate-200/70 bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] p-4 sm:p-6 lg:p-7">
                        <MarketplaceHeader />

                        <div className="mt-8 flex flex-col gap-8 lg:flex-row">
                            <CategorySidebar
                                selected={selectedCategory}
                                onChange={setSelectedCategory}
                            />

                            <div className="flex-1">
                                {/* Quick filter chips */}
                                <div className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white/90 p-3 shadow-sm">
                                    {QUICK_FILTERS.map((filter) => {
                                        const isActive = selectedCategory === filter.value;
                                        return (
                                            <button
                                                key={filter.value}
                                                type="button"
                                                onClick={() => setSelectedCategory(filter.value)}
                                                aria-pressed={isActive}
                                                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                                                    isActive
                                                        ? "bg-[linear-gradient(135deg,#0f2f6d_0%,#2563eb_100%)] text-white shadow-md shadow-blue-200"
                                                        : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
                                                }`}
                                            >
                                                {filter.label}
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
                                                {count === 1
                                                    ? "1 product available"
                                                    : `${count} products available`}
                                            </p>
                                            <p className="text-xs text-slate-500">
                                                Curated for your laundry setup
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-3">
                                        <Link
                                            to="/marketplace/cart"
                                            className="relative inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white py-2.5 pl-4 pr-4 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-[#0f2f6d]"
                                            aria-label={`Cart with ${totalItems} ${totalItems === 1 ? "item" : "items"}`}
                                        >
                                            <ShoppingCart className="h-4 w-4 text-blue-700" />
                                            Cart
                                            {totalItems > 0 ? (
                                                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0f3f9f] px-1 text-[10px] font-bold text-white">
                                                    {totalItems}
                                                </span>
                                            ) : null}
                                        </Link>

                                        <div className="relative">
                                            <select
                                                value={sort}
                                                onChange={(e) =>
                                                    setSort(e.target.value as SortOption)
                                                }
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

                                <ProductGrid products={filteredProducts} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}