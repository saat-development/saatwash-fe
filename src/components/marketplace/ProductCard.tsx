import { memo, useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "@/types/product";
import { Star } from "lucide-react";

interface Props {
    product: Product;
}

const PRODUCT_TYPE_LABELS: Record<Product["type"], string> = {
    "washing-machine": "Washing Machine",
    "machine-board": "Machine Board",
};

const FALLBACK_IMAGE = "/images/hero-machine.png";

function formatPrice(price: number, currency: string): string {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
    }).format(price);
}

function ProductCard({ product }: Props) {
    const [imgError, setImgError] = useState(false);

    const isMachine = product.type === "washing-machine";
    const outOfStock = (product.stock ?? 0) <= 0;
    const inquiryMessage = encodeURIComponent(
        `I am interested in ${product.name}${product.brand ? ` from ${product.brand}` : ""}. Please share availability and next steps.`,
    );
    const inquiryHref = `/contact?subject=Product%20Inquiry&message=${inquiryMessage}`;

    return (
        <article className="group relative flex flex-col overflow-hidden rounded-[1.6rem] border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_45px_rgba(15,47,109,0.12)]">
            
            <div className="relative aspect-square overflow-hidden bg-slate-50">
                <Link
                    to={`/marketplace/product/${product.id}`}
                    className="block h-full w-full"
                    aria-label={`View ${product.name} details`}
                >
                    <img
                        src={imgError ? FALLBACK_IMAGE : product.image}
                        alt={product.name}
                        loading="lazy"
                        onError={() => setImgError(true)}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent" />
                </Link>

                
                <span
                    className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${
                        isMachine
                            ? "bg-blue-600/90 text-white"
                            : "bg-violet-600/90 text-white"
                    }`}
                >
                    {PRODUCT_TYPE_LABELS[product.type]}
                </span>

                
                {outOfStock ? (
                    <span className="absolute right-3 top-3 rounded-full bg-red-500/90 px-3 py-1 text-xs font-semibold text-white shadow-sm">
                        Out of stock
                    </span>
                ) : (
                    <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-emerald-600 shadow-sm backdrop-blur">
                        In stock
                    </span>
                )}
            </div>

          
            <div className="flex flex-1 flex-col p-5">
                
                <div className="flex items-center justify-between gap-2">
                    {product.brand ? (
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                            {product.brand}
                        </span>
                    ) : (
                        <span />
                    )}

                    {product.rating ? (
                        <div className="flex items-center gap-1 text-xs">
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            <span className="font-semibold text-slate-700">
                                {product.rating.toFixed(1)}
                            </span>
                            <span className="text-slate-400">
                                ({product.reviews ?? 0})
                            </span>
                        </div>
                    ) : null}
                </div>

                <h3 className="mt-2 text-base font-bold text-slate-900 line-clamp-1">
                    {product.name}
                </h3>

                <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-slate-500">
                    {product.description}
                </p>

               
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                        <span className="block text-lg font-extrabold text-slate-900">
                            {formatPrice(product.price, product.currency)}
                        </span>
                    </div>
                    {outOfStock ? (
                        <button
                            type="button"
                            disabled
                            className="inline-flex h-7 items-center justify-center rounded-lg bg-slate-200 px-2.5 text-sm font-medium whitespace-nowrap text-slate-500"
                        >
                            Buy Now
                        </button>
                    ) : (
                        <Link
                            to={inquiryHref}
                            className="inline-flex h-7 items-center justify-center rounded-lg bg-blue-700 px-2.5 text-sm font-medium whitespace-nowrap text-white transition hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200"
                            aria-label={`Inquire about ${product.name}`}
                        >
                            Buy Now
                        </Link>
                    )}
                </div>
            </div>
        </article>
    );
}

export default memo(ProductCard);