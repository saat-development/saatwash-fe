import { memo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '@/types/product';
import OrderModal from './OrderModal';

interface Props {
  product: Product;
}

const FALLBACK_IMAGE = '/images/hero-machine.png';

function formatPrice(price: number, currency: string): string {
  if (!price) return 'Ask for price';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

function ProductCard({ product }: Props) {
  const [imgError, setImgError] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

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

        <span className="absolute left-3 top-3 rounded-full bg-blue-600/90 px-3 py-1 text-xs font-semibold text-white shadow-sm">
          {product.categoryName}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="mt-2 flex-1 text-base font-bold text-slate-900 line-clamp-2">
          {product.name}
        </h3>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <span className="block text-lg font-extrabold text-slate-900">
              {formatPrice(product.price, product.currency)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsOrderModalOpen(true)}
            className="inline-flex h-7 items-center justify-center rounded-lg bg-blue-700 px-2.5 text-sm font-medium whitespace-nowrap text-white transition hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200"
            aria-label={`Buy ${product.name} now`}
          >
            Buy Now
          </button>
        </div>
      </div>

      {isOrderModalOpen && (
        <OrderModal
          productId={product.id}
          productName={product.name}
          productCategory={product.categoryName}
          productImage={product.image}
          quantity={1}
          unitPrice={product.price}
          currency={product.currency}
          formattedUnitPrice={formatPrice(product.price, product.currency)}
          onClose={() => setIsOrderModalOpen(false)}
        />
      )}
    </article>
  );
}

export default memo(ProductCard);
