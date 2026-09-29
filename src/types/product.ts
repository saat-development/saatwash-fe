export interface ProductCategory {
  id: string;
  name: string;
}

/** A sellable ProductVariant, as returned by saat-content-be (ProductVariantDto). */
export interface ProductVariant {
  id: string;
  name: string;
  sku?: string;
  price: number;
  isDefault: boolean;
  isActive: boolean;
  attributes?: Record<string, string>;
}

/** Shape returned by GET /saatmenu-integration/products (ProductSummaryDto). */
export interface ProductSummary {
  id: string;
  name: string;
  description?: string;
  price: number;
  currency: string;
  categoryId?: string;
  categoryName?: string;
  image?: string;
  isAvailable?: boolean;
  productType?: string;
  brand?: string;
  specifications?: Record<string, string>;
  variants?: ProductVariant[];
}

/** Shape returned by GET /saatmenu-integration/products/:id (ProductDetailsDto). */
export interface ProductDetail extends ProductSummary {
  images?: string[];
}

/** Product normalized for the UI. */
export interface Product {
  id: string;
  name: string;
  description: string;
  categoryId: string | null;
  categoryName: string;
  price: number;
  currency: string;
  image: string;
  images: string[];
  isAvailable: boolean;
  productType?: string;
  brand?: string;
  specifications: Record<string, string>;
  variants: ProductVariant[];
  /**
   * True only when this product came from the offline sample catalog
   * fallback (the real API was unreachable), never inferred from its ID —
   * a live product can coincidentally share an ID with a sample product.
   * Demo/preview behavior in the order flow must key off this flag.
   */
  isOffline: boolean;
}
