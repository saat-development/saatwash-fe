import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { isAxiosError } from 'axios';
import {
  ArrowLeft,
  Award,
  Check,
  ChevronRight,
  Layers,
  Minus,
  Plus,
  ShoppingCart,
} from 'lucide-react';

import { useProductDetail } from '@/hooks/useProductDetail';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useLanguage } from '@/context/LanguageContext';
import { useSeoHead } from '@/hooks/useSeoHead';
import { useSiteSettings } from '@/hooks/useSiteSettings';
import type { PublicSeoData } from '@/api/publicSeo';
import OrderModal from '@/components/marketplace/OrderModal';
import type { ProductVariant } from '@/types/product';

function pickDefaultVariant(variants: ProductVariant[]): ProductVariant | null {
  return (
    variants.find((variant) => variant.isDefault && variant.isActive) ??
    variants.find((variant) => variant.isActive) ??
    null
  );
}

const content = {
  en: {
    loading: 'Loading product…',
    somethingWrong: 'Something Went Wrong',
    loadErrorDescription: "We couldn't load this product. Please try again later.",
    backToMarketplace: 'Back to Marketplace',
    notFoundTitle: 'Product Not Found',
    notFoundDescription: 'The product you are looking for does not exist.',
    askForPrice: 'Ask for price',
    home: 'Home',
    marketplace: 'Marketplace',
    unavailable: 'Unavailable',
    inStock: 'In Stock',
    sku: 'SKU',
    brand: 'Brand',
    productType: 'Product Type',
    specifications: 'Specifications',
    description: 'Description',
    productDescription: 'Product Description',
    noDescription: 'No description available for this product.',
    selectVariant: 'Select Variant',
    quantity: 'Quantity',
    decreaseQuantity: 'Decrease quantity',
    increaseQuantity: 'Increase quantity',
    total: 'Total',
    shopNow: 'Shop Now',
    shopNowDemo: 'Shop Now',
    newBadge: 'New',
    offlineNotice:
      "We couldn't reach the product server, so you're viewing a sample product for reference only. Ordering here only shows a demo preview — no real order is placed.",
  },
  km: {
    loading: 'កំពុងផ្ទុកផលិតផល…',
    somethingWrong: 'មានបញ្ហាកើតឡើង',
    loadErrorDescription: 'យើងមិនអាចផ្ទុកផលិតផលនេះបានទេ។ សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ។',
    backToMarketplace: 'ត្រឡប់ទៅទីផ្សារ',
    notFoundTitle: 'រកមិនឃើញផលិតផល',
    notFoundDescription: 'ផលិតផលដែលអ្នកកំពុងស្វែងរកមិនមានទេ។',
    askForPrice: 'សាកសួរតម្លៃ',
    home: 'ទំព័រដើម',
    marketplace: 'ទីផ្សារ',
    unavailable: 'អស់ស្តុក',
    inStock: 'មានស្តុក',
    sku: 'លេខកូដ',
    brand: 'ម៉ាក',
    productType: 'ប្រភេទផលិតផល',
    specifications: 'ព័ត៌មានលម្អិត',
    description: 'ការពិពណ៌នា',
    productDescription: 'ការពិពណ៌នាផលិតផល',
    noDescription: 'មិនមានការពិពណ៌នាសម្រាប់ផលិតផលនេះទេ។',
    selectVariant: 'ជ្រើសរើសម៉ូដែល',
    quantity: 'បរិមាណ',
    decreaseQuantity: 'បន្ថយបរិមាណ',
    increaseQuantity: 'បង្កើនបរិមាណ',
    total: 'សរុប',
    shopNow: 'ទិញឥឡូវនេះ',
    shopNowDemo: 'ទិញឥឡូវនេះ',
    newBadge: 'ថ្មី',
    offlineNotice:
      'យើងមិនអាចភ្ជាប់ទៅម៉ាស៊ីនមេផលិតផលបានទេ ដូច្នេះអ្នកកំពុងមើលផលិតផលគំរូសម្រាប់យោងតែប៉ុណ្ណោះ។ ការបញ្ជាទិញនៅទីនេះគ្រាន់តែបង្ហាញការសាកល្បងប៉ុណ្ណោះ មិនមានការបញ្ជាទិញពិតប្រាកដទេ។',
  },
};

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: product, isLoading, isError, error } = useProductDetail(id);
  const isNotFound = isAxiosError(error) && error.response?.status === 404;
  const { track } = useAnalytics();
  const { language } = useLanguage();
  const t = content[language];
  const { data: siteSettings } = useSiteSettings();

  // Product-detail pages have no CMS SEO entry (see App.tsx's isProductDetailRoute
  // skip) — build the same head-tag shape directly from the loaded product
  // instead, so a JS-capable crawler (and the tab itself) sees real
  // product metadata rather than generic site-brand fallbacks.
  const productSeo: PublicSeoData | null = product
    ? {
        project: 'WASH',
        pagePath: `/marketplace/product/${product.id}`,
        language: language === 'km' ? 'KM' : 'EN',
        slug: null,
        metaTitle: product.name,
        metaDescription: product.description || null,
        openGraphTitle: product.name,
        openGraphDescription: product.description || null,
        // Only ever set this to a genuinely absolute URL: real catalog
        // products' images are already absolute (served from the SaatMenu
        // media host), but the offline mock catalog's images are local,
        // relative frontend asset paths (e.g. "/images/..."), and would
        // resolve to a broken backend-host URL if passed through unchanged.
        openGraphImageUrl: /^https?:\/\//i.test(product.image) ? product.image : null,
        canonicalUrl: `${window.location.origin}/marketplace/product/${product.id}`,
        robotsIndex: true,
        robotsFollow: true,
        includeInSitemap: false,
      }
    : null;

  useSeoHead(productSeo, siteSettings?.brandName);
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [activeTab, setActiveTab] = useState<'description' | 'specifications'>('description');
  const galleryImages =
    product && product.images.length > 0
      ? product.images
      : ([product?.image].filter(Boolean) as string[]);

  useEffect(() => {
    setSelectedVariant(product ? pickDefaultVariant(product.variants) : null);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    track('PRODUCT_VIEW', { metadata: { productId: product.id, productName: product.name } });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id]);

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <p className="text-sm text-slate-500">{t.loading}</p>
      </div>
    );
  }

  if (isError && !isNotFound) {
    return (
      <div className="min-h-screen bg-white">
        <main className="flex min-h-[60vh] items-center justify-center px-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-slate-900">{t.somethingWrong}</h1>
            <p className="mt-2 text-sm text-slate-500">{t.loadErrorDescription}</p>
            <button
              type="button"
              onClick={() => navigate('/marketplace')}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0f3f9f] px-5 py-3 text-white"
            >
              <ArrowLeft size={16} />
              {t.backToMarketplace}
            </button>
          </div>
        </main>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <main className="flex min-h-[60vh] items-center justify-center px-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-slate-900">{t.notFoundTitle}</h1>
            <p className="mt-2 text-sm text-slate-500">{t.notFoundDescription}</p>
            <button
              type="button"
              onClick={() => navigate('/marketplace')}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0f3f9f] px-5 py-3 text-white"
            >
              <ArrowLeft size={16} />
              {t.backToMarketplace}
            </button>
          </div>
        </main>
      </div>
    );
  }

  const displayPrice = selectedVariant ? selectedVariant.price : product.price;
  const formattedPrice = displayPrice
    ? new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: product.currency,
      }).format(displayPrice)
    : t.askForPrice;

  const categoryLabel = product.categoryName;
  const hasVariants = product.variants.length > 0;
  // Offline sample products are forced `isAvailable: false` by the catalog
  // fallback (no real inventory behind them), but ordering still works for
  // them via OrderModal's honestly-labeled demo preview, so don't gate on
  // that flag the way a real out-of-stock product is gated.
  // `product.isOffline` (set only by the catalog fallback, never inferred
  // from the ID) is the source of truth here.
  const isMock = product.isOffline;
  const canOrder =
    (product.isAvailable || isMock) && (!hasVariants || Boolean(selectedVariant?.isActive));

  const handleIncrease = () => {
    setQuantity((current) => current + 1);
  };

  const handleDecrease = () => {
    setQuantity((current) => Math.max(current - 1, 1));
  };

  const handleShopNow = () => {
    if (!canOrder) return;
    track('CTA_CLICK', { metadata: { label: 'Shop Now', productId: product?.id } });
    setIsOrderModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <main>
        <section className="border-b border-slate-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="transition hover:text-[#0f3f9f]"
              >
                {t.home}
              </button>
              <ChevronRight size={13} />
              <button
                type="button"
                onClick={() => navigate('/marketplace')}
                className="transition hover:text-[#0f3f9f]"
              >
                {t.marketplace}
              </button>
              <ChevronRight size={13} />
              <span>{categoryLabel}</span>
              <ChevronRight size={13} />
              <span className="font-medium text-slate-900">{product.name}</span>
            </div>
          </div>
        </section>

        <section className="bg-[#f8f9fb] py-6 sm:py-8">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            {product.isOffline && (
              <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm font-medium text-amber-800">
                {t.offlineNotice}
              </div>
            )}

            <div className="grid gap-8 xl:grid-cols-[1fr_320px]">
              {/* Main content column */}
              <div>
                <div className="grid gap-8 lg:grid-cols-2">
                  {/* Image block: vertical thumb rail + main image */}
                  <div className="flex gap-3">
                    <div className="flex flex-col gap-3">
                      {galleryImages.map((thumb, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => setSelectedImageIndex(index)}
                          className={`flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-white p-1.5 transition ${
                            index === selectedImageIndex
                              ? 'border-[#0f3f9f] ring-1 ring-[#0f3f9f]'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <img
                            src={thumb}
                            alt={`${product.name} view ${index + 1}`}
                            className="h-full w-full object-contain"
                          />
                        </button>
                      ))}
                    </div>

                    <div className="relative flex-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_18px_rgba(15,23,42,0.04)]">
                      <div className="absolute left-3 top-3 z-10 rounded-md bg-[#0f3f9f] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                        {t.newBadge}
                      </div>

                      <div className="flex h-[360px] items-center justify-center p-6 sm:h-[420px]">
                        <img
                          src={galleryImages[selectedImageIndex] ?? product.image}
                          alt={product.name}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Info block */}
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#eef3ff] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0f3f9f]">
                        {categoryLabel}
                      </span>
                      {!canOrder && (
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                          {t.unavailable}
                        </span>
                      )}
                    </div>

                    <h1 className="mt-3 text-2xl font-bold leading-[1.15] tracking-[-0.03em] text-slate-900 sm:text-[1.9rem]">
                      {product.name}
                    </h1>

                    <p className="mt-3 text-2xl font-bold tracking-[-0.03em] text-slate-900">
                      {formattedPrice}
                    </p>

                    {selectedVariant && (
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700">
                          {selectedVariant.name}
                        </span>
                        {selectedVariant.sku && (
                          <span className="text-xs text-slate-400">
                            {t.sku}: {selectedVariant.sku}
                          </span>
                        )}
                      </div>
                    )}

                    {product.description && (
                      <p className="mt-3 text-sm leading-6 text-slate-600">{product.description}</p>
                    )}

                    {(product.brand || product.productType) && (
                      <div className="mt-5 flex flex-wrap gap-6 border-t border-slate-200 pt-4">
                        {product.brand && (
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eef3ff] text-[#0f3f9f]">
                              <Award size={16} />
                            </span>
                            <div>
                              <p className="text-[11px] uppercase tracking-[0.1em] text-slate-400">
                                {t.brand}
                              </p>
                              <p className="text-sm font-semibold text-slate-900">
                                {product.brand}
                              </p>
                            </div>
                          </div>
                        )}
                        {product.productType && (
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eef3ff] text-[#0f3f9f]">
                              <Layers size={16} />
                            </span>
                            <div>
                              <p className="text-[11px] uppercase tracking-[0.1em] text-slate-400">
                                {t.productType}
                              </p>
                              <p className="text-sm font-semibold text-slate-900">
                                {product.productType}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {Object.keys(product.specifications).length > 0 && (
                      <div className="mt-5 border-t border-slate-200 pt-4">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                          {t.specifications}
                        </p>
                        <dl className="mt-2.5 space-y-1.5">
                          {Object.entries(product.specifications).map(([key, value]) => (
                            <div key={key} className="flex items-center gap-2 text-sm">
                              <dt className="text-slate-500">{key}:</dt>
                              <dd className="font-semibold text-slate-900">{value}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    )}
                  </div>
                </div>

                {/* Tabs + description + gallery */}
                <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_18px_rgba(15,23,42,0.04)]">
                  <div className="flex items-center gap-6 border-b border-slate-200 px-6">
                    <button
                      type="button"
                      onClick={() => setActiveTab('description')}
                      className={`border-b-2 py-4 text-sm font-semibold transition ${
                        activeTab === 'description'
                          ? 'border-[#0f3f9f] text-[#0f3f9f]'
                          : 'border-transparent text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {t.description}
                    </button>
                    {Object.keys(product.specifications).length > 0 && (
                      <button
                        type="button"
                        onClick={() => setActiveTab('specifications')}
                        className={`border-b-2 py-4 text-sm font-semibold transition ${
                          activeTab === 'specifications'
                            ? 'border-[#0f3f9f] text-[#0f3f9f]'
                            : 'border-transparent text-slate-500 hover:text-slate-700'
                        }`}
                      >
                        {t.specifications}
                      </button>
                    )}
                  </div>

                  <div className="p-6">
                    {activeTab === 'description' ? (
                      <>
                        <h2 className="text-lg font-bold text-slate-900">{t.productDescription}</h2>
                        <p className="mt-3 text-sm leading-7 text-slate-600">
                          {product.description || t.noDescription}
                        </p>

                        {galleryImages.length > 1 && (
                          <div className="mt-6 grid grid-cols-3 gap-4">
                            {galleryImages.map((img, index) => (
                              <div
                                key={index}
                                className="flex h-28 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 sm:h-36"
                              >
                                <img
                                  src={img}
                                  alt={`${product.name} detail ${index + 1}`}
                                  className="h-full w-full object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <h2 className="text-lg font-bold text-slate-900">{t.specifications}</h2>
                        <dl className="mt-3 divide-y divide-slate-100">
                          {Object.entries(product.specifications).map(([key, value]) => (
                            <div
                              key={key}
                              className="flex items-center justify-between gap-3 py-2.5 text-sm"
                            >
                              <dt className="text-slate-500">{key}</dt>
                              <dd className="font-semibold text-slate-900">{value}</dd>
                            </div>
                          ))}
                        </dl>
                      </>
                    )}
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => navigate('/marketplace')}
                    className="inline-flex items-center gap-2 rounded-full border border-[#dfe8ff] bg-[#f7f9ff] px-5 py-2.5 text-sm font-semibold text-[#0f3f9f] transition hover:gap-3 hover:bg-[#edf4ff]"
                  >
                    <ArrowLeft size={16} />
                    {t.backToMarketplace}
                  </button>
                </div>
              </div>

              {/* Sidebar: Select Variant panel */}
              <div className="xl:sticky xl:top-6 xl:self-start">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_18px_rgba(15,23,42,0.04)]">
                  <div className="flex items-center justify-between bg-[linear-gradient(135deg,#eff6ff_0%,#f0f9ff_100%)] px-5 py-3.5">
                    <p className="text-sm font-bold text-slate-900">{t.selectVariant}</p>
                    <p className="flex items-center gap-1.5 text-xs font-semibold">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${canOrder ? 'bg-sky-500' : 'bg-red-400'}`}
                      />
                      <span className={canOrder ? 'text-sky-600' : 'text-red-500'}>
                        {canOrder ? t.inStock : t.unavailable}
                      </span>
                    </p>
                  </div>

                  <div className="p-5">
                    {hasVariants && (
                      <div className="grid grid-cols-3 gap-3">
                        {product.variants.map((variant) => {
                          const isSelected = selectedVariant?.id === variant.id;

                          return (
                            <button
                              key={variant.id}
                              type="button"
                              title={variant.name}
                              disabled={!variant.isActive}
                              onClick={() => setSelectedVariant(variant)}
                              className={`relative flex min-w-0 flex-col items-center gap-1 overflow-hidden rounded-xl border px-2 py-3 text-center transition ${
                                isSelected
                                  ? 'border-sky-500 bg-sky-50 shadow-[0_0_0_1px_rgba(14,165,233,0.4)]'
                                  : 'border-slate-200 bg-white hover:border-sky-300 hover:bg-sky-50/30'
                              } ${!variant.isActive ? 'cursor-not-allowed opacity-40' : ''}`}
                            >
                              {isSelected && variant.isActive && (
                                <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-sky-500 text-white shadow">
                                  <Check size={10} strokeWidth={3} />
                                </span>
                              )}

                              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-50">
                                <img
                                  src={product.image}
                                  alt={variant.name}
                                  className="h-full w-full object-contain"
                                />
                              </div>

                              <p className="mt-0.5 w-full truncate text-xs font-semibold leading-tight text-slate-900">
                                {variant.name}
                              </p>
                              <p className="w-full truncate text-sm font-bold leading-tight text-sky-600">
                                {new Intl.NumberFormat('en-US', {
                                  style: 'currency',
                                  currency: product.currency,
                                }).format(variant.price)}
                              </p>
                              {variant.sku && (
                                <p className="w-full truncate text-[10px] leading-tight text-slate-400">
                                  {t.sku}: {variant.sku}
                                </p>
                              )}
                              {!variant.isActive && (
                                <p className="w-full truncate text-[10px] font-semibold leading-tight text-red-500">
                                  {t.unavailable}
                                </p>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <div
                      className={`flex items-center justify-between gap-4 ${hasVariants ? 'mt-5 border-t border-slate-100 pt-5' : ''}`}
                    >
                      <span className="text-sm font-medium text-slate-700">{t.quantity}</span>
                      <div className="flex items-center overflow-hidden rounded-lg border border-slate-300 bg-white shadow-sm">
                        <button
                          type="button"
                          onClick={handleDecrease}
                          disabled={quantity <= 1}
                          className="flex h-10 w-10 items-center justify-center text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                          aria-label={t.decreaseQuantity}
                        >
                          <Minus size={15} />
                        </button>
                        <span className="flex h-10 w-12 items-center justify-center border-x border-slate-300 text-base font-semibold text-slate-900">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={handleIncrease}
                          className="flex h-10 w-10 items-center justify-center text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                          aria-label={t.increaseQuantity}
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                    </div>

                    {displayPrice > 0 && (
                      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                        <span className="text-sm font-medium text-slate-700">{t.total}</span>
                        <span className="text-lg font-bold text-slate-900">
                          {new Intl.NumberFormat('en-US', {
                            style: 'currency',
                            currency: product.currency,
                          }).format(displayPrice * quantity)}
                        </span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={handleShopNow}
                      disabled={!canOrder}
                      className="mt-5 flex h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 text-base font-semibold text-white shadow-[0_10px_20px_rgba(2,132,199,0.22)] transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
                    >
                      <ShoppingCart size={18} />
                      {canOrder ? (isMock ? t.shopNowDemo : t.shopNow) : t.unavailable}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {isOrderModalOpen && canOrder && (
        <OrderModal
          productId={product.id}
          isDemoProduct={product.isOffline}
          productVariantId={selectedVariant?.id}
          productName={product.name}
          productCategory={product.categoryName}
          productImage={product.image}
          quantity={quantity}
          unitPrice={displayPrice}
          currency={product.currency}
          formattedUnitPrice={formattedPrice}
          onClose={() => setIsOrderModalOpen(false)}
        />
      )}
    </div>
  );
};

export default ProductDetail;
