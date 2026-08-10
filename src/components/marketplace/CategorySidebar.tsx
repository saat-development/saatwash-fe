import type { ProductType } from "@/types/product";
import { products } from "@/lib/mock/products";
import { LayoutGrid, WashingMachine, CircuitBoard } from "lucide-react";

interface Props {
    selected: ProductType | "all";
    onChange: (value: ProductType | "all") => void;
}

const categories: {
    label: string;
    value: ProductType | "all";
    icon: typeof LayoutGrid;
}[] = [
    { label: "All Products", value: "all", icon: LayoutGrid },
    { label: "Washing Machines", value: "washing-machine", icon: WashingMachine },
    { label: "Machine Boards", value: "machine-board", icon: CircuitBoard },
];

function getCount(value: ProductType | "all"): number {
    if (value === "all") return products.length;
    return products.filter((p) => p.type === value).length;
}

export default function CategorySidebar({ selected, onChange }: Props) {
    return (
        <aside className="w-full rounded-[1.5rem] border border-slate-200 bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)] p-4 shadow-sm lg:w-64">
            <div className="mb-4">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-blue-700">
                    Browse
                </p>
                <h2 className="mt-1 text-lg font-bold text-slate-900">
                    Product Category
                </h2>
            </div>

            <div className="flex flex-col gap-2">
                {categories.map((item) => {
                    const Icon = item.icon;
                    const isActive = selected === item.value;

                    return (
                        <button
                            key={item.value}
                            type="button"
                            onClick={() => onChange(item.value)}
                            aria-pressed={isActive}
                            className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-all ${
                                isActive
                                    ? "bg-[linear-gradient(135deg,#0f2f6d_0%,#2563eb_100%)] text-white shadow-md shadow-blue-200"
                                    : "bg-white text-slate-700 ring-1 ring-slate-100 hover:bg-slate-50 hover:text-blue-700"
                            }`}
                        >
                            <span className="flex items-center gap-3">
                                <Icon
                                    className={`h-5 w-5 shrink-0 ${
                                        isActive ? "text-sky-200" : "text-blue-600"
                                    }`}
                                />
                                {item.label}
                            </span>

                            <span
                                className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                                    isActive
                                        ? "bg-white/20 text-white"
                                        : "bg-slate-100 text-slate-500"
                                }`}
                            >
                                {getCount(item.value)}
                            </span>
                        </button>
                    );
                })}
            </div>
        </aside>
    );
}