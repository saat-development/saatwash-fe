import api from './axios';
import type { ProductCategory, ProductDetail, ProductSummary } from '@/types/product';

interface ProductListResponse {
  data: ProductSummary[];
  total: number;
  page: number;
  limit: number;
}

/** Pages through GET /products until every product has been collected. */
export async function fetchAllProducts(): Promise<ProductSummary[]> {
  const limit = 100;
  const all: ProductSummary[] = [];
  let page = 1;

  for (;;) {
    const { data } = await api.get<ProductListResponse>('/products', {
      params: { page, limit },
    });
    all.push(...data.data);
    if (all.length >= data.total || data.data.length === 0) break;
    page += 1;
  }

  return all;
}

export async function fetchProductCategories(): Promise<ProductCategory[]> {
  const { data } = await api.get<ProductCategory[]>('/categories');
  return data;
}

export async function fetchProductDetail(id: string): Promise<ProductDetail> {
  const { data } = await api.get<ProductDetail>(`/products/${id}`);
  return data;
}
