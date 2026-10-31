import { fetchAllProducts, fetchProductCategories, fetchProductDetail } from '@/api/product';
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from '@/data/mockProducts';
import type {
  Product,
  ProductCategory,
  ProductDetail,
  ProductSummary,
  ProductVariant,
} from '@/types/product';
import heroMachine from '@/assets/images/hero-machine.png';

const FALLBACK_IMAGE = heroMachine;

/** The variant a product's card/detail page selects and displays by default: the active default variant, or the first active one. */
export function pickDefaultVariant(variants: ProductVariant[]): ProductVariant | null {
  return (
    variants.find((variant) => variant.isDefault && variant.isActive) ??
    variants.find((variant) => variant.isActive) ??
    null
  );
}

/**
 * The price actually shown to the customer for a product — the default
 * variant's price when one exists, falling back to the product's own price.
 * Must be used anywhere a product's price is displayed or compared (e.g.
 * sorting), since `product.price` alone (the catalog's aggregate minimum
 * across all variants) can differ from the specific variant a product card
 * displays.
 */
export function getDisplayPrice(product: Product): number {
  return pickDefaultVariant(product.variants)?.price ?? product.price;
}

export interface Catalog {
  products: Product[];
  categories: ProductCategory[];
  /** True when the real catalog API was unreachable and this is offline sample data, not live inventory. */
  isOffline: boolean;
}

function normalizeProduct(
  product: ProductSummary | ProductDetail,
  options?: { forceUnavailable?: boolean; isOffline?: boolean },
): Product {
  const description = 'description' in product ? (product.description ?? '') : '';
  const images =
    'images' in product && product.images && product.images.length > 0
      ? product.images
      : product.image
        ? [product.image]
        : [];

  return {
    id: product.id,
    name: product.name,
    description,
    categoryId: product.categoryId ?? null,
    categoryName: product.categoryName ?? 'Uncategorized',
    price: product.price,
    currency: product.currency,
    image: product.image ?? FALLBACK_IMAGE,
    images,
    isAvailable: options?.forceUnavailable ? false : (product.isAvailable ?? true),
    productType: product.productType,
    brand: product.brand,
    specifications: product.specifications ?? {},
    variants: product.variants ?? [],
    isOffline: options?.isOffline ?? false,
  };
}

/**
 * Fetches the WASH catalog from saat-content-be and normalizes it for the UI.
 * Categories are optional to the catalog view, so a category-fetch failure
 * degrades to an empty category list instead of failing the whole catalog.
 *
 * If the products request itself fails (e.g. the saatmenu backend is down),
 * an offline sample catalog is shown instead so the marketplace page isn't
 * empty — but it is explicitly marked `isOffline: true` and every sample
 * product is forced `isAvailable: false` so it renders as browsable-only,
 * non-purchasable reference data rather than live, orderable inventory.
 */
export async function getCatalog(): Promise<Catalog> {
  try {
    const [summaries, categories] = await Promise.all([
      fetchAllProducts(),
      fetchProductCategories().catch(() => [] as ProductCategory[]),
    ]);

    return { products: summaries.map((p) => normalizeProduct(p)), categories, isOffline: false };
  } catch {
    return {
      products: MOCK_PRODUCTS.map((p) =>
        normalizeProduct(p, { forceUnavailable: true, isOffline: true }),
      ),
      categories: MOCK_CATEGORIES,
      isOffline: true,
    };
  }
}

/**
 * Fetches a single product's full detail (description, gallery) from
 * saat-content-be. On failure, falls back to the matching offline sample
 * product (forced `isAvailable: false`, same reasoning as `getCatalog`) so a
 * direct product link still resolves to something instead of an error page.
 */
export async function getProductDetail(id: string): Promise<Product> {
  try {
    const detail = await fetchProductDetail(id);
    return normalizeProduct(detail);
  } catch (error) {
    const mock = MOCK_PRODUCTS.find((product) => product.id === id);
    if (mock) return normalizeProduct(mock, { forceUnavailable: true, isOffline: true });
    throw error;
  }
}
