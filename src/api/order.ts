import api from './axios';
import type { Invoice, OrderRequest } from '@/types/order';

/**
 * Places a real order against SaatMenu via saat-content-be's
 * /saatmenu-integration/orders endpoint. Failures (validation, inventory
 * rejection, or the backend being unreachable) are propagated to the
 * caller — an order is only ever confirmed from a server-issued invoice.
 */
export async function placeOrder(request: OrderRequest): Promise<Invoice> {
  const { data } = await api.post<Invoice>('/orders', {
    project: 'WASH',
    ...request,
  });

  return data;
}
