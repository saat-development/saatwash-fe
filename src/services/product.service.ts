import { fetchAllProducts, fetchProductCategories, fetchProductDetail } from '@/api/product';
import type {
  Product,
  ProductCategory,
  ProductDetail,
  ProductSummary,
  ProductVariant,
} from '@/types/product';

const FALLBACK_IMAGE = '/images/hero-machine.png';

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
}

function normalizeProduct(product: ProductSummary | ProductDetail): Product {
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
    isAvailable: product.isAvailable ?? true,
    productType: product.productType,
    brand: product.brand,
    specifications: product.specifications ?? {},
    variants: product.variants ?? [],
  };
}

/**
 * Fetches the WASH catalog from saat-content-be and normalizes it for the UI.
 * Categories are optional to the catalog view, so a category-fetch failure
 * degrades to an empty category list instead of failing the whole catalog.
 */
export async function getCatalog(): Promise<Catalog> {
  const [summaries, categories] = await Promise.all([
    fetchAllProducts(),
    fetchProductCategories().catch(() => [] as ProductCategory[]),
  ]);

  return { products: summaries.map(normalizeProduct), categories };
}

/** Fetches a single product's full detail (description, gallery) from saat-content-be. */
export async function getProductDetail(id: string): Promise<Product> {
  const detail = await fetchProductDetail(id);
  return normalizeProduct(detail);
}
