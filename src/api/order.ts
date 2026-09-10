import api from './axios';
import type { Invoice, OrderRequest } from '@/types/order';

/** Places a real order against SaatMenu via saat-content-be's /saatmenu-integration/orders endpoint. */
export async function placeOrder(request: OrderRequest): Promise<Invoice> {
  const { data } = await api.post<Invoice>('/orders', {
    project: 'WASH',
    ...request,
  });

  return data;
}
