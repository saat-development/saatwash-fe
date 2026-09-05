import { fetchAllProducts, fetchProductCategories, fetchProductDetail } from '@/api/product';
import type { Product, ProductCategory, ProductDetail, ProductSummary } from '@/types/product';

const FALLBACK_IMAGE = '/images/hero-machine.png';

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
