export interface OrderRequest {
  productId: string;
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
