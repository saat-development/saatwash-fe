import { Link } from 'react-router-dom';
import {
    ArrowLeft,
    Minus,
    Plus,
    ShoppingBag,
    Trash2,
} from "lucide-react";

import { useCartStore } from "../../store/cartStore";

/**
 * Ordering is inquiry-based: the cart's terminal action opens the contact
 * form pre-filled with the selected items, quantities, and totals, which the
 * customer sends to place an order. A dedicated checkout flow is intentionally
 * deferred to a later release.
 */
const Cart = () => {
    const items = useCartStore((state) => state.items);
    const updateQuantity = useCartStore((state) => state.updateQuantity);
    const removeFromCart = useCartStore((state) => state.removeFromCart);
    const clearCart = useCartStore((state) => state.clearCart);
    const totalItems = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
    const shipping: number = 0;
    const total = subtotal + shipping;

    const orderDetailLines = items.map(
        (item) => `- ${item.name} x${item.quantity} (${item.currency} ${(item.price * item.quantity).toLocaleString()})`
    );
    const orderSummary = [
        `Subtotal: ${items[0]?.currency ?? "USD"} ${subtotal.toLocaleString()}`,
        `Shipping: Free`,
        `Total: ${items[0]?.currency ?? "USD"} ${total.toLocaleString()}`,
    ];
    const inquiryMessage = [
        "I would like to place an order for the following items:",
        "",
        ...orderDetailLines,
        "",
        ...orderSummary,
    ].join("\n");
    const inquiryHref = `/contact?subject=Order%20Inquiry&message=${encodeURIComponent(inquiryMessage)}`;

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-slate-50">
                <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                    <Link to="/marketplace" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-[#0f3f9f]">
                        <ArrowLeft size={17} />
                        <span>Continue Shopping</span>
                    </Link>
                    <div className="mt-8 flex min-h-[500px] flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white px-6 text-center shadow-sm">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#eef3ff]">
                            <ShoppingBag size={38} className="text-[#0f3f9f]" />
                        </div>
                        <h1 className="mt-6 text-2xl font-bold text-slate-900">Your Cart is Empty</h1>
                        <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                            You haven't added any products to your cart yet. Browse our marketplace and find the right laundry solution for you.
                        </p>
                        <Link to="/marketplace" className="mt-7 rounded-xl bg-[#0f3f9f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0c3382]">
                            Start Shopping
                        </Link>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div>
                    <Link to="/marketplace" className="inline-flex items-center gap-2 text-base font-medium text-slate-600 transition hover:text-[#0f3f9f]">
                        <ArrowLeft size={19} />
                        <span>Continue Shopping</span>
                    </Link>
                    <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                      
                            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0f3f9f] sm:text-3xl">
                                   Shopping Cart
                            </h1>
                            <p className="mt-2 text-base text-slate-500">
                                Review your selected products and contact us to place your order.
                            </p>
                        </div>
                        <p className="text-sm font-medium text-slate-500">
                            {totalItems}{" "}
                            {totalItems === 1 ? "item" : "items"}
                        </p>
                    </div>
                </div>

                <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
                    <div className="space-y-4">
                        {items.map((item) => {
                            const itemTotal = item.price * item.quantity;
                            const isUnavailable =
                                item.stock !== undefined && item.stock <= 0;
                            const maxQuantity = isUnavailable
                                ? item.quantity
                                : item.stock !== undefined && item.stock > 0
                                  ? item.stock
                                  : 999;
                            const typeText = item.type
                                .split("-")
                                .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
                                .join(" ");

                            return (
                                <div key={item.id} className="rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                                    <div className="flex flex-col gap-5 sm:flex-row">
                                        <Link to={`/marketplace/product/${item.id}`}
                                            className="flex h-40 w-full shrink-0 items-center justify-center overflow-hidden rounded-[16px] bg-slate-100 sm:h-32 sm:w-32">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="h-full w-full object-contain"
                                            />
                                        </Link>

                                        <div className="flex flex-1 flex-col">
                                            <div className="flex items-start justify-between gap-4">
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#0f3f9f]">
                                                        {item.category}
                                                    </p>
                                                    <Link to={`/marketplace/product/${item.id}`}
                                                        className="mt-2 block text-[1.15rem] font-bold tracking-[-0.03em] text-slate-900 transition hover:text-[#0f3f9f] sm:text-[1.5rem]">
                                                        {item.name}
                                                    </Link>
                                                    <p className="mt-2 text-sm leading-6 text-slate-500">
                                                        {item.description}
                                                    </p>
                                                    <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px] font-semibold text-slate-600">
                                                        <span className="rounded-full bg-[#eef3ff] px-2.5 py-1 text-[#0f3f9f]">
                                                            {typeText}
                                                        </span>
                                                        {item.brand && (
                                                            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-600">
                                                                {item.brand}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 hover:text-red-600"
                                                    aria-label={`Remove ${item.name} from cart`}
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>

                                            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-5">
                                                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 shadow-sm">
                                                    <button
                                                        type="button"
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        disabled={item.quantity <= 1}
                                                        className="flex h-10 w-10 items-center justify-center rounded-l-xl text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                                                        aria-label={`Decrease ${item.name} quantity`}
                                                    >
                                                        <Minus size={15} />
                                                    </button>
                                                    <span className="flex h-10 w-12 items-center justify-center border-x border-slate-200 text-sm font-semibold text-slate-900">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        disabled={isUnavailable || item.quantity >= maxQuantity}
                                                        className="flex h-10 w-10 items-center justify-center rounded-r-xl text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                                                        aria-label={`Increase ${item.name} quantity`}
                                                    >
                                                        <Plus size={15} />
                                                    </button>
                                                </div>
                                                <p className="text-lg font-bold text-slate-900 sm:text-[1.2rem]">
                                                    {item.currency} {itemTotal.toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        <div className="flex justify-end pt-2">
                            <button
                                type="button"
                                onClick={clearCart}
                                className="text-sm font-medium text-slate-500 transition hover:text-red-500"
                            >
                                Clear Cart
                            </button>
                        </div>
                    </div>

                    <aside className="h-fit rounded-[18px] border border-[#e2e8f0] bg-[#eaf0f7] p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)] sm:p-6">
                        <h2 className="text-[1.6rem] font-bold tracking-[-0.04em] text-slate-900">Order Summary</h2>
                        <dl className="mt-5 space-y-3 text-sm">
                            <div className="flex items-center justify-between">
                                <dt className="text-slate-500">Subtotal</dt>
                                <dd className="font-medium text-slate-900">
                                    {items[0]?.currency} {subtotal.toLocaleString()}
                                </dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-slate-500">Shipping</dt>
                                <dd className="font-medium text-slate-900">
                                    {shipping === 0 ? "Free" : `${items[0]?.currency} ${shipping.toLocaleString()}`}
                                </dd>
                            </div>
                            <div className="flex items-center justify-between border-t border-slate-200 pt-3">
                                <dt className="text-base font-semibold text-slate-900">Total</dt>
                                <dd className="text-[1.45rem] font-bold text-[#0f3f9f]">
                                    {items[0]?.currency} {total.toLocaleString()}
                                </dd>
                            </div>
                        </dl>
                        <Link
                            to={inquiryHref}
                            className="mt-6 block w-full rounded-xl bg-[#0f3f9f] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#0c3382]"
                        >
                            Place Order via Contact
                        </Link>
                    </aside>
                </div>
            </main>
        </div>
    );
};

export default Cart;