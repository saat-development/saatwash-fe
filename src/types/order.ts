export interface OrderRequest {
  productId: string;
  /** Selected ProductVariant.id. Omit to let the backend auto-select the cheapest active variant. */
  productVariantId?: string;
  quantity: number;
  customerName: string;
  customerPhone: string;
  /** Stable per logical order attempt — resend the SAME value on every retry. */
  idempotencyKey: string;
}

export interface InvoiceItem {
  productId: string;
  quantity: number;
  lineTotal: number;
}

export interface Invoice {
  orderId: string;
  customerName: string;
  customerPhone: string;
  items: InvoiceItem[];
  total: number;
  currency: string;
}
