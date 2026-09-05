export interface ProductCategory {
  id: string;
  name: string;
}

/** Shape returned by GET /saatmenu-integration/products (ProductSummaryDto). */
export interface ProductSummary {
  id: string;
  name: string;
  price: number;
  currency: string;
  categoryId?: string;
  categoryName?: string;
  image?: string;
}

/** Shape returned by GET /saatmenu-integration/products/:id (ProductDetailsDto). */
export interface ProductDetail extends ProductSummary {
  description?: string;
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
}
