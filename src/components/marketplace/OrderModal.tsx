import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { isAxiosError } from 'axios';
import {
  Check,
  CreditCard,
  Home,
  Loader2,
  Lock,
  Minus,
  Package,
  Phone,
  Plus,
  Receipt,
  ShoppingCart,
  Trash2,
  User,
  X,
} from 'lucide-react';

import { placeOrder } from '@/api/order';
import type { Invoice } from '@/types/order';

interface Props {
  productId: string;
  /**
   * True only when this product came from the offline sample catalog
   * fallback (set by product.service.ts from the live-vs-fallback fetch
   * outcome, never inferred from the product's ID) — a live product can
   * coincidentally share an ID with a sample product, so ID-matching alone
   * cannot be trusted to decide whether a real order should be placed.
   */
  isDemoProduct: boolean;
  productVariantId?: string;
  productName: string;
  productCategory?: string;
  productImage?: string;
  quantity: number;
  unitPrice: number;
  currency: string;
  formattedUnitPrice: string;
  onClose: () => void;
}

export default function OrderModal({
  productId,
  isDemoProduct,
  productVariantId,
  productName,
  productCategory,
  productImage,
  quantity,
  unitPrice,
  currency,
  formattedUnitPrice,
  onClose,
}: Props) {
  const navigate = useNavigate();
  const [localQuantity, setLocalQuantity] = useState(quantity);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  // Order is placed (and the invoice already exists) before "payment" — held
  // here until the static payment step below is confirmed, since SaatMenu
  // doesn't have real payment collection yet. This step is always a no-op
  // success; it exists only so the checkout flow visually matches what it
  // will look like once real payment is wired up.
  const [pendingInvoice, setPendingInvoice] = useState<Invoice | null>(null);
  const [isConfirmingPayment, setIsConfirmingPayment] = useState(false);
  // The offline sample catalog has no real backend counterpart to order
  // against, so a mock product's "order" is a locally-generated preview only
  // — never sent anywhere and never presented as a confirmed order.
  const [isDemoOrder, setIsDemoOrder] = useState(false);
  const isMockProduct = isDemoProduct;
  // Generated once per modal open (one logical order attempt) and resent
  // unchanged on every retry below, so a lost/timed-out response followed by
  // the user resubmitting can't create a duplicate order upstream.
  const [idempotencyKey] = useState(() => crypto.randomUUID());

  const currencyFormatter = useMemo(
    () => new Intl.NumberFormat('en-US', { style: 'currency', currency }),
    [currency],
  );
  const formattedSubtotal = currencyFormatter.format(unitPrice * localQuantity);

  const handleIncrease = () => setLocalQuantity((current) => current + 1);
  const handleDecrease = () => setLocalQuantity((current) => Math.max(1, current - 1));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    // The offline sample catalog isn't a real product the SaatMenu backend
    // knows about, so there is nothing to actually order — build a local
    // preview instead of calling the API (which would either fail or, worse,
    // silently succeed against an unrelated real product with the same id
    // shape). This never touches placeOrder(), so real products keep going
    // through the real API with real error propagation, unchanged below.
    // Contact details are optional here (the form below says so) since
    // nothing is actually sent anywhere for a preview.
    if (isMockProduct) {
      setErrorMessage(null);
      setIsSubmitting(true);
      setPendingInvoice({
        orderId: idempotencyKey,
        // orderNumber omitted: never shown, since the demo confirmation
        // below renders its own "Demo Order Preview" badge instead of
        // "Order #" — there's no real SaatMenu order behind a mock product.
        customerName: customerName.trim() || 'Demo Customer',
        customerPhone: customerPhone.trim() || 'N/A',
        items: [{ productId, quantity: localQuantity, lineTotal: unitPrice * localQuantity }],
        total: unitPrice * localQuantity,
        currency,
      });
      setIsDemoOrder(true);
      setIsSubmitting(false);
      return;
    }

    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMessage('Name and phone number are required.');
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const result = await placeOrder({
        productId,
        productVariantId,
        quantity: localQuantity,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        idempotencyKey,
      });

      setPendingInvoice(result);
    } catch (error) {
      setErrorMessage(
        isAxiosError(error) && error.response?.data?.message
          ? String(error.response.data.message)
          : "Couldn't place your order. Please try again later.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDone = () => {
    onClose();
    navigate('/');
  };

  // Static/always-succeeds placeholder for real payment collection, which
  // SaatMenu doesn't support yet — the order itself was already placed (or
  // previewed, for a demo product) in handleSubmit above; this step only
  // gates when the invoice is revealed, so the checkout flow has the right
  // shape (order → pay → invoice) ahead of real payment being wired in.
  const handleConfirmPayment = () => {
    setIsConfirmingPayment(true);
    setInvoice(pendingInvoice);
    setIsConfirmingPayment(false);
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 py-8 backdrop-blur-sm">
      <div
        className={`relative max-h-[95vh] w-full overflow-y-auto rounded-3xl bg-white shadow-2xl ${
          invoice || pendingInvoice ? 'max-w-lg' : 'max-w-4xl p-8 sm:p-10'
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          aria-label="Close"
          className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
        >
          <X size={22} />
        </button>

        {!invoice && pendingInvoice ? (
          <div className="px-7 pb-7 pt-8 sm:px-8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#2563eb_0%,#0f3f9f_100%)] shadow-[0_8px_20px_rgba(15,63,159,0.28)]">
                <CreditCard size={24} className="text-white" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900">Payment</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Your order has been placed — confirm payment to finish
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">
              Payment isn't connected to SaatMenu yet, so this step is a placeholder — confirming
              always succeeds and doesn't charge anything.
            </div>

            <div className="mt-5 flex items-center justify-between rounded-2xl border border-slate-200 p-4">
              <span className="text-sm font-medium text-slate-700">Amount due</span>
              <span className="text-xl font-extrabold text-[#0f3f9f]">
                {pendingInvoice.total.toFixed(2)} {pendingInvoice.currency}
              </span>
            </div>

            <button
              type="button"
              onClick={handleConfirmPayment}
              disabled={isConfirmingPayment}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0f3f9f] px-5 py-3.5 text-base font-semibold text-white shadow-[0_14px_28px_rgba(15,63,159,0.22)] transition duration-150 hover:bg-[#0c3382] hover:shadow-[0_18px_32px_rgba(15,63,159,0.3)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Lock size={16} />
              Confirm payment
            </button>
          </div>
        ) : invoice ? (
          <div>
            <div className="relative overflow-hidden bg-[linear-gradient(180deg,#f0f5ff_0%,#ffffff_100%)] px-8 pb-4 pt-8 text-center">
              <div className="relative mx-auto flex h-16 w-16 animate-[pop-in_0.5s_cubic-bezier(0.34,1.56,0.64,1)] items-center justify-center rounded-full bg-[linear-gradient(135deg,#2563eb_0%,#0f3f9f_100%)] shadow-[0_12px_28px_rgba(15,63,159,0.35)] ring-4 ring-[#eaf0ff]">
                <Check size={28} className="stroke-[3] text-white" />
              </div>
              <h2 className="relative mt-3 text-xl font-extrabold tracking-tight text-slate-900">
                {isDemoOrder ? 'Demo Order Preview' : 'Thank You For Your Order!'}
              </h2>
              {isDemoOrder ? (
                <p className="relative mt-1.5 inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
                  Sample product — no real order was placed
                </p>
              ) : (
                <p className="relative mt-1.5 inline-block rounded-full bg-[#eaf0ff] px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#0f3f9f]">
                  {/* Falls back to the old abbreviated-UUID display when the
                      SaatMenu deployment doesn't send orderNumber yet, so a
                      real confirmed order never shows a blank/undefined id. */}
                  Order #{invoice.orderNumber ?? invoice.orderId.slice(0, 8).toUpperCase()}
                </p>
              )}
            </div>

            <div className="rounded-t-[28px] bg-white px-7 pb-6 pt-2 sm:px-8">
              <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eaf0ff] text-[#0f3f9f] shadow-sm">
                  <User size={17} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold text-slate-800">
                    {invoice.customerName}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-sm text-slate-500">
                    <Phone size={13} />
                    {invoice.customerPhone}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-slate-200 p-4">
                <div className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                  <Receipt size={15} />
                  Order Summary
                </div>

                <div className="divide-y divide-dashed divide-slate-200">
                  {invoice.items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-2.5">
                      <div>
                        <p className="text-base font-medium text-slate-800">{productName}</p>
                        <p className="mt-0.5 text-sm text-slate-500">
                          {item.quantity} × {formattedUnitPrice}
                        </p>
                      </div>
                      <span className="text-base font-semibold text-slate-900">
                        {item.lineTotal.toFixed(2)} {invoice.currency}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-2.5 flex items-center justify-between border-t border-dashed border-slate-200 pt-3">
                  <span className="text-base font-semibold text-slate-500">Total</span>
                  <span className="text-2xl font-extrabold text-[#0f3f9f]">
                    {invoice.total.toFixed(2)} {invoice.currency}
                  </span>
                </div>
              </div>

              <p className="mt-3 text-center text-xs text-slate-400">
                {isDemoOrder
                  ? 'This is a preview only — this product is offline sample data and no order was sent anywhere.'
                  : 'Our team will contact you shortly to confirm delivery.'}
              </p>

              <button
                type="button"
                onClick={handleDone}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0f3f9f] px-5 py-3.5 text-base font-semibold text-white shadow-[0_14px_28px_rgba(15,63,159,0.22)] transition duration-150 hover:bg-[#0c3382] hover:shadow-[0_18px_32px_rgba(15,63,159,0.3)] active:scale-[0.98]"
              >
                <Home size={18} />
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#2563eb_0%,#0f3f9f_100%)] shadow-[0_8px_20px_rgba(15,63,159,0.28)]">
                <ShoppingCart size={24} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                  {isMockProduct ? 'Demo Order Preview' : 'Place Your Order'}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {isMockProduct
                    ? 'This is a sample product — submitting only shows a preview, no real order is placed.'
                    : "You're just one step away from checkout"}
                </p>
              </div>
            </div>

            {isMockProduct && (
              <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">
                Demo mode: this product is offline sample data. Continuing will not place a real
                order.
              </div>
            )}

            <div className="mt-8 grid gap-8 md:grid-cols-[1.35fr_1fr]">
              {/* Product line, table-style like a real cart */}
              <div className="overflow-hidden rounded-2xl border border-slate-200">
                <div className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-4 border-b border-slate-100 bg-slate-50 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
                  <span>Product</span>
                  <span>Quantity</span>
                  <span>Total</span>
                  <span className="text-right">Action</span>
                </div>

                <div className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-4 px-5 py-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
                      {productImage ? (
                        <img
                          src={productImage}
                          alt={productName}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <Package size={26} className="text-slate-300" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-base font-semibold text-slate-900">
                        {productName}
                      </p>
                      {productCategory && (
                        <p className="mt-0.5 truncate text-sm text-slate-500">{productCategory}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center overflow-hidden rounded-full border border-slate-300">
                    <button
                      type="button"
                      onClick={handleDecrease}
                      disabled={localQuantity <= 1}
                      aria-label="Decrease quantity"
                      className="flex h-9 w-9 items-center justify-center text-slate-500 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Minus size={15} />
                    </button>
                    <span className="min-w-[2rem] text-center text-sm font-semibold text-slate-900">
                      {localQuantity}
                    </span>
                    <button
                      type="button"
                      onClick={handleIncrease}
                      aria-label="Increase quantity"
                      className="flex h-9 w-9 items-center justify-center text-slate-500 transition hover:bg-slate-50"
                    >
                      <Plus size={15} />
                    </button>
                  </div>

                  <span className="whitespace-nowrap text-base font-bold text-slate-900">
                    {formattedSubtotal}
                  </span>

                  <button
                    type="button"
                    onClick={onClose}
                    disabled={isSubmitting}
                    aria-label="Cancel this order"
                    className="justify-self-end text-slate-300 transition hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-slate-300"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              {/* Order summary + contact details */}
              <div className="rounded-2xl border border-slate-200 p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                  Order Summary
                </p>

                <div className="mt-4 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between text-slate-500">
                    <span>Subtotal</span>
                    <span className="font-semibold text-slate-800">{formattedSubtotal}</span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-dashed border-slate-200 pt-3">
                  <span className="text-base font-bold text-slate-900">Total</span>
                  <span className="text-xl font-extrabold text-[#0f3f9f]">{formattedSubtotal}</span>
                </div>

                {errorMessage && (
                  <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {errorMessage}
                  </div>
                )}

                <div className="mt-5 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                    Contact details{isMockProduct ? ' (optional for this demo)' : ''}
                  </p>
                  <div>
                    <label htmlFor="customerName" className="text-sm font-medium text-slate-700">
                      Your name
                    </label>
                    <div className="relative mt-1.5">
                      <User
                        size={18}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        id="customerName"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Sok Dara"
                        className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 text-base outline-none focus:border-[#0f3f9f] focus:ring-1 focus:ring-[#0f3f9f]"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="customerPhone" className="text-sm font-medium text-slate-700">
                      Phone number
                    </label>
                    <div className="relative mt-1.5">
                      <Phone
                        size={18}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        id="customerPhone"
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+855 12 345 678"
                        className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 text-base outline-none focus:border-[#0f3f9f] focus:ring-1 focus:ring-[#0f3f9f]"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0f3f9f] px-5 py-4 text-base font-semibold text-white shadow-[0_14px_28px_rgba(15,63,159,0.22)] transition duration-150 hover:bg-[#0c3382] hover:shadow-[0_18px_32px_rgba(15,63,159,0.3)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 disabled:active:scale-100"
                >
                  {isSubmitting ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <ShoppingCart size={18} />
                  )}
                  {isSubmitting
                    ? 'Placing order…'
                    : isMockProduct
                      ? 'Preview demo order'
                      : 'Place order'}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body,
  );
}
