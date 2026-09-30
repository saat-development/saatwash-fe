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
  /**
   * Human-readable sequential order number from SaatMenu (e.g. 42), shown to
   * the customer instead of the UUID. Optional: older/not-yet-migrated
   * SaatMenu deployments don't send this field, so callers must fall back
   * to `orderId` when it's missing rather than rendering it blindly.
   */
  orderNumber?: number;
  customerName: string;
  customerPhone: string;
  items: InvoiceItem[];
  total: number;
  currency: string;
}
