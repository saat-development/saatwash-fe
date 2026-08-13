import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    Check,
    ChevronRight,
    Minus,
    Plus,
    RotateCcw,
    ShieldCheck,
    ShoppingCart,
    Truck,
    Wrench,
} from "lucide-react";

import { products } from "../../lib/mock/products";

const ProductDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const product = products.find((item) => item.id === id);
    const [quantity, setQuantity] = useState(1);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const galleryImages = [product?.image, product?.image, product?.image].filter(
        Boolean
    ) as string[];

    if (!product) {
        return (
            <div className="min-h-screen bg-white">
                <main className="flex min-h-[60vh] items-center justify-center px-4">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold text-slate-900">
                            Product Not Found
                        </h1>
                        <p className="mt-2 text-sm text-slate-500">
                            The product you are looking for does not exist.
                        </p>
                        <button
                            type="button"
                            onClick={() => navigate("/marketplace")}
                            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0f3f9f] px-5 py-3 text-white"
                        >
                            <ArrowLeft size={16} />
                            Back to Marketplace
                        </button>
                    </div>
                </main>
            </div>
        );
    }

    const formattedPrice = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: product.currency,
    }).format(product.price);

    const categoryLabel =
        product.category === "home"
            ? "Home Machines"
            : product.category === "business"
              ? "Business Machines"
              : "Replacement Parts";

    const isInStock = product.stock === undefined || product.stock > 0;

    const handleIncrease = () => {
        const stock = product.stock;
        if (stock === undefined) {
            setQuantity((current) => current + 1);
            return;
        }

        setQuantity((current) => Math.min(current + 1, stock));
    };

    const handleDecrease = () => {
        setQuantity((current) => Math.max(current - 1, 1));
    };

    const handleAddToCart = () => {
        console.log("Add to cart:", {
            productId: product.id,
            quantity,
        });
    };

    const checkoutEnabled = false;

    const handleBuyNow = () => {
        if (!checkoutEnabled) {
            return;
        }

        navigate("/marketplace/checkout", {
            state: {
                productId: product.id,
                quantity,
            },
        });
    };

    const handlePreviousImage = () => {
        setSelectedImageIndex((current) =>
            current === 0 ? galleryImages.length - 1 : current - 1
        );
    };

    const handleNextImage = () => {
        setSelectedImageIndex((current) =>
            current === galleryImages.length - 1 ? 0 : current + 1
        );
    };

    const ratingPercentage = ((Math.min(Math.max(product.rating ?? 0, 0), 5) / 5) * 100);

    return (
        <div className="min-h-screen bg-white">
            <main>
                <section className="border-b border-slate-100 bg-white">
                    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <button
                                type="button"
                                onClick={() => navigate("/")}
                                className="transition hover:text-[#0f3f9f]"
                            >
                                Home
                            </button>
                            <ChevronRight size={13} />
                            <button
                                type="button"
                                onClick={() => navigate("/marketplace")}
                                className="transition hover:text-[#0f3f9f]"
                            >
                                Marketplace
                            </button>
                            <ChevronRight size={13} />
                            <span>{categoryLabel}</span>
                            <ChevronRight size={13} />
                            <span className="font-medium text-slate-900">
                                {product.name}
                            </span>
                        </div>
                    </div>
                </section>

                <section className="bg-[#f7f7f7] py-8 sm:py-10 lg:py-12">
                    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
                        <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
                            <div className="flex flex-col">
                                <div className="relative overflow-hidden rounded-[18px] border border-slate-200 bg-[#f2f2f2] shadow-[0_4px_18px_rgba(15,23,42,0.04)]">
                                    <div className="absolute left-4 top-4 z-10 rounded-md bg-[#0f3f9f] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                                        New
                                    </div>

                                    <button
                                        type="button"
                                        aria-label="Previous image"
                                        onClick={handlePreviousImage}
                                        className="absolute left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-600 shadow-[0_4px_14px_rgba(15,23,42,0.08)] transition hover:border-[#0f3f9f] hover:text-[#0f3f9f]"
                                    >
                                        <ArrowLeft size={18} />
                                    </button>

                                    <button
                                        type="button"
                                        aria-label="Next image"
                                        onClick={handleNextImage}
                                        className="absolute right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-600 shadow-[0_4px_14px_rgba(15,23,42,0.08)] transition hover:border-[#0f3f9f] hover:text-[#0f3f9f]"
                                    >
                                        <ArrowRight size={18} />
                                    </button>

                                    <div className="flex h-[420px] items-center justify-center p-8 sm:h-[520px] lg:h-[560px]">
                                        <img
                                            src={galleryImages[selectedImageIndex] ?? product.image}
                                            alt={product.name}
                                            className="h-full w-full object-contain"
                                        />
                                    </div>
                                </div>

                                <div className="mt-5 flex items-center gap-3">
                                    <button
                                        type="button"
                                        aria-label="Previous thumbnail"
                                        onClick={handlePreviousImage}
                                        className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-500 shadow-sm transition hover:border-[#0f3f9f] hover:text-[#0f3f9f]"
                                    >
                                        <ArrowLeft size={18} />
                                    </button>

                                    <div className="flex flex-1 items-center justify-center gap-4">
                                        {galleryImages.map((thumb, index) => (
                                            <button
                                                key={index}
                                                type="button"
                                                onClick={() => setSelectedImageIndex(index)}
                                                className={`flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border bg-white p-2 transition ${
                                                    index === selectedImageIndex
                                                        ? "border-[#0f3f9f] ring-1 ring-[#0f3f9f]"
                                                        : "border-slate-200"
                                                }`}
                                            >
                                                <img
                                                    src={thumb}
                                                    alt={`${product.name} view ${index + 1}`}
                                                    className="h-full w-full object-contain"
                                                />
                                            </button>
                                        ))}
                                    </div>

                                    <button
                                        type="button"
                                        aria-label="Next thumbnail"
                                        onClick={handleNextImage}
                                        className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-500 shadow-sm transition hover:border-[#0f3f9f] hover:text-[#0f3f9f]"
                                    >
                                        <ArrowRight size={18} />
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-col pt-2">
                                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0f3f9f]">
                                    {categoryLabel}
                                </p>
                                <h1 className="mt-4 max-w-[540px] text-[2.2rem] font-bold leading-[1.08] tracking-[-0.04em] text-slate-900 sm:text-[2.8rem]">
                                    {product.name}
                                </h1>

                                {product.rating !== undefined && (
                                    <div className="mt-4 flex items-center gap-2">
                                        <div className="relative inline-flex items-center text-lg leading-none">
                                            <div className="flex gap-0.5 text-slate-300">
                                                {Array.from({ length: 5 }).map((_, index) => (
                                                    <span key={index}>★</span>
                                                ))}
                                            </div>
                                            <div
                                                className="absolute inset-0 flex gap-0.5 overflow-hidden text-[#f7b500]"
                                                style={{ width: `${ratingPercentage}%` }}
                                            >
                                                {Array.from({ length: 5 }).map((_, index) => (
                                                    <span key={index}>★</span>
                                                ))}
                                            </div>
                                        </div>

                                        <span className="text-[1.05rem] font-semibold text-slate-800">
                                            {product.rating}
                                        </span>
                                        {product.reviews !== undefined && (
                                            <span className="text-sm text-slate-500">
                                                ({product.reviews} reviews)
                                            </span>
                                        )}
                                    </div>
                                )}

                                <div className="mt-5 border-b border-slate-200 pb-5">
                                    <div className="flex items-center justify-between gap-3">
                                        <p className="text-[2.1rem] font-bold tracking-[-0.04em] text-[#0f3f9f]">
                                            {formattedPrice}
                                        </p>
                                        <span className="text-[13px] uppercase tracking-[0.14em] text-slate-500">
                                            SKU: {product.id.toUpperCase()}
                                        </span>
                                    </div>

                                    <div className="mt-3 flex items-center gap-2 text-sm font-medium text-green-600">
                                        <Check size={16} className="stroke-[2.5]" />
                                        <span>{isInStock ? "In Stock" : "Out of Stock"}</span>
                                    </div>
                                </div>

                                <div className="mt-6 max-w-[560px]">
                                    <p className="text-[1.04rem] leading-8 text-slate-600">
                                        {product.description}
                                    </p>
                                </div>

                                <div className="mt-7 flex items-center gap-4">
                                    <span className="text-lg font-medium text-slate-700">
                                        Quantity:
                                    </span>
                                    <div className="flex items-center overflow-hidden rounded-lg border border-slate-300 bg-white shadow-sm">
                                        <button
                                            type="button"
                                            onClick={handleDecrease}
                                            disabled={quantity <= 1}
                                            className="flex h-12 w-12 items-center justify-center text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                                            aria-label="Decrease quantity"
                                        >
                                            <Minus size={16} />
                                        </button>
                                        <span className="flex h-12 w-14 items-center justify-center border-x border-slate-300 text-lg font-semibold text-slate-900">
                                            {quantity}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={handleIncrease}
                                            disabled={
                                                product.stock !== undefined &&
                                                quantity >= product.stock
                                            }
                                            className="flex h-12 w-12 items-center justify-center text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                                            aria-label="Increase quantity"
                                        >
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                </div>

                                <div className="mt-8 grid grid-cols-2 gap-3 sm:max-w-[520px]">
                                    <button
                                        type="button"
                                        onClick={handleAddToCart}
                                        disabled={!isInStock}
                                        className="flex h-[52px] items-center justify-center gap-3 rounded-xl border border-[#0f3f9f] bg-white px-5 text-base font-semibold text-[#0f3f9f] transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        <ShoppingCart size={18} />
                                        Add to Cart
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleBuyNow}
                                        disabled={!isInStock || !checkoutEnabled}
                                        className="flex h-[52px] items-center justify-center gap-3 rounded-xl bg-[#0f3f9f] px-5 text-base font-semibold text-white shadow-[0_10px_20px_rgba(15,63,159,0.18)] transition hover:bg-[#0c3382] disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        Buy Now
                                    </button>
                                </div>

                                <div className="mt-7 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-4">
                                    <div className="flex items-start gap-3">
                                        <Truck size={25} className="mt-0.5 flex-shrink-0 text-[#0f3f9f]" />
                                        <div>
                                            <p className="text-[15px] font-semibold text-slate-800">
                                                Delivery
                                            </p>
                                            <p className="mt-1 text-[13px] text-slate-500">
                                                Fast delivery
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Wrench size={25} className="mt-0.5 flex-shrink-0 text-[#0f3f9f]" />
                                        <div>
                                            <p className="text-[15px] font-semibold text-slate-800">
                                                Installation
                                            </p>
                                            <p className="mt-1 text-[13px] text-slate-500">
                                                Available
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <ShieldCheck size={25} className="mt-0.5 flex-shrink-0 text-[#0f3f9f]" />
                                        <div>
                                            <p className="text-[15px] font-semibold text-slate-800">
                                                Warranty
                                            </p>
                                            <p className="mt-1 text-[13px] text-slate-500">
                                                1 Year
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <RotateCcw size={25} className="mt-0.5 flex-shrink-0 text-[#0f3f9f]" />
                                        <div>
                                            <p className="text-[15px] font-semibold text-slate-800">
                                                Support
                                            </p>
                                            <p className="mt-1 text-[13px] text-slate-500">
                                                24/7 Support
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-[#eef3ff] py-10 sm:py-12">
                    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
                        <div className="overflow-hidden rounded-[28px] border border-[#dfe8ff] bg-white shadow-[0_12px_35px_rgba(15,63,159,0.08)]">
                            <div className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
                                <div>
                                    <div className="inline-flex items-center rounded-full bg-[#eaf0ff] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0f3f9f]">
                                        Overview
                                    </div>
                                    <h2 className="mt-4 text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">
                                        Product Description
                                    </h2>

                                    <div className="mt-6 space-y-4 text-base leading-8 text-slate-600">
                                        <p>{product.description}</p>

                                        <p>
                                            Designed with reliable cleaning performance
                                            and efficient operation, this product is
                                            suitable for everyday laundry needs.
                                        </p>

                                        <p>
                                            Ideal for homes, apartments, hotels,
                                            laundromats, and other laundry
                                            environments.
                                        </p>
                                    </div>

                                    {product.specs && product.specs.length > 0 && (
                                        <div className="mt-7 flex flex-wrap gap-3">
                                            {product.specs.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="rounded-full border border-[#dfe8ff] bg-[#f4f8ff] px-3 py-1.5 text-xs font-medium text-[#123e9d]"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-[#f4f7ff] p-4 shadow-inner">
                                    <div className="flex h-[260px] items-center justify-center rounded-[18px] bg-white p-5 shadow-sm">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="h-full w-full object-contain"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-white py-8">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <button
                            type="button"
                            onClick={() => navigate("/marketplace")}
                            className="inline-flex items-center gap-2 rounded-full border border-[#dfe8ff] bg-[#f7f9ff] px-5 py-2.5 text-sm font-semibold text-[#0f3f9f] transition hover:gap-3 hover:bg-[#edf4ff]"
                        >
                            <ArrowLeft size={16} />
                            Back to Marketplace
                        </button>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default ProductDetail;