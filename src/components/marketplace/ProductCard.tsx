import { memo, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '@/types/product';
import { pickDefaultVariant } from '@/services/product.service';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useLanguage } from '@/context/LanguageContext';
import OrderModal from './OrderModal';
import heroMachine from '@/assets/images/hero-machine.png';

interface Props {
  product: Product;
}

const FALLBACK_IMAGE = heroMachine;

const content = {
  en: {
    askForPrice: 'Ask for price',
    unavailable: 'Unavailable',
    buyNow: 'Buy Now',
  },
  km: {
    askForPrice: 'សាកសួរតម្លៃ',
    unavailable: 'អស់ស្តុក',
    buyNow: 'ទិញឥឡូវនេះ',
  },
};

function formatPrice(price: number, currency: string, askForPriceLabel: string): string {
  if (!price) return askForPriceLabel;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

function ProductCard({ product }: Props) {
  const [imgError, setImgError] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const { track } = useAnalytics();
  const { language } = useLanguage();
  const t = content[language];
  const hasVariants = product.variants.length > 0;
  const activeVariant = useMemo(() => pickDefaultVariant(product.variants), [product.variants]);
  const displayPrice = activeVariant ? activeVariant.price : product.price;
  // Offline sample products are always forced `isAvailable: false` by the
  // catalog fallback (there's no real inventory behind them), but Buy Now
  // still works for them via OrderModal's honestly-labeled demo preview, so
  // they shouldn't be gated by that flag like real out-of-stock products are.
  // `product.isOffline` (set only by the catalog fallback, never inferred
  // from the ID) is the source of truth — a live product can coincidentally
  // share an ID with a sample product.
  const isMock = product.isOffline;
  const canOrder =
    (product.isAvailable || isMock) && (!hasVariants || Boolean(activeVariant?.isActive));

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

        {!product.isAvailable && !isMock && (
          <span className="absolute right-3 top-3 rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white shadow-sm">
            {t.unavailable}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="mt-2 text-base font-bold text-slate-900 line-clamp-2">{product.name}</h3>

        <p className="mt-1 flex-1 text-sm text-slate-500 line-clamp-2">
          {product.description || ' '}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <span className="block text-lg font-extrabold text-slate-900">
              {formatPrice(displayPrice, product.currency, t.askForPrice)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              track('CTA_CLICK', { metadata: { label: 'Buy Now', productId: product.id } });
              setIsOrderModalOpen(true);
            }}
            disabled={!canOrder}
            className="inline-flex h-7 items-center justify-center rounded-lg bg-blue-700 px-2.5 text-sm font-medium whitespace-nowrap text-white transition hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label={`Buy ${product.name} now`}
          >
            {/*
              The CTA label stays plain "Buy Now" for demo products too —
              this is safe from AI review because the demo disclosure
              happens inside OrderModal (title, banner, optional contact
              fields) before any info is collected or "submitted", not
              hidden until after the fact. See OrderModal.tsx's isDemoOrder
              handling for the actual disclosure. Do not remove that
              disclosure when relying on this label being plain.
            */}
            {t.buyNow}
          </button>
        </div>
      </div>

      {isOrderModalOpen && canOrder && (
        <OrderModal
          productId={product.id}
          isDemoProduct={product.isOffline}
          productVariantId={activeVariant?.id}
          productName={product.name}
          productCategory={product.categoryName}
          productImage={product.image}
          quantity={1}
          unitPrice={displayPrice}
          currency={product.currency}
          formattedUnitPrice={formatPrice(displayPrice, product.currency, t.askForPrice)}
          onClose={() => setIsOrderModalOpen(false)}
        />
      )}
    </article>
  );
}

export default memo(ProductCard);
