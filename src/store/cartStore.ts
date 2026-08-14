import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { StateStorage } from "zustand/middleware";

import type { Product } from "../types/product";
import { products } from "../lib/mock/products";

export interface CartItem extends Product {
    quantity: number;
}
interface CartState {
    items: CartItem[];
    addToCart: (product: Product, quantity?: number) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    getTotalItems: () => number;
    getSubtotal: () => number;
}

const inMemoryStorage = new Map<string, string>();

const safeStorage: StateStorage = {
    getItem: (name) => {
        try {
            if (typeof window === "undefined") {
                return inMemoryStorage.get(name) ?? null;
            }

            return window.localStorage.getItem(name);
        } catch {
            return inMemoryStorage.get(name) ?? null;
        }
    },
    setItem: (name, value) => {
        try {
            if (typeof window === "undefined") {
                inMemoryStorage.set(name, value);
                return;
            }

            window.localStorage.setItem(name, value);
        } catch {
            inMemoryStorage.set(name, value);
        }
    },
    removeItem: (name) => {
        try {
            if (typeof window === "undefined") {
                inMemoryStorage.delete(name);
                return;
            }

            window.localStorage.removeItem(name);
        } catch {
            inMemoryStorage.delete(name);
        }
    },
};

/**
 * Reconciles a persisted cart item against the current catalog so that
 * rehydrated items always reflect the latest price/stock fields. Items whose
 * product no longer exists in the catalog are dropped.
 */
const reconcileItem = (item: CartItem): CartItem | null => {
    const current = products.find((product) => product.id === item.id);
    if (!current) {
        return null;
    }

    // Products that are no longer in stock cannot be ordered; drop them from
    // the cart during rehydration so they can't be ordered or quantitied up.
    if (current.stock !== undefined && current.stock <= 0) {
        return null;
    }

    const stockLimit =
        current.stock !== undefined && current.stock > 0
            ? current.stock
            : undefined;
    const nextQuantity =
        stockLimit !== undefined ? Math.min(item.quantity, stockLimit) : item.quantity;

    return { ...current, quantity: nextQuantity };
};

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            addToCart: (product, quantity = 1) => {
                set((state) => {
                    const normalizedQuantity = Math.max(quantity, 1);
                    const stockLimit =
                        product.stock !== undefined && product.stock > 0
                            ? product.stock
                            : undefined;

                    if (product.stock !== undefined && product.stock <= 0) {
                        return state;
                    }

                    const existingItem = state.items.find(
                        (item) => item.id === product.id
                    );

                    if (existingItem) {
                        const mergedQuantity = existingItem.quantity + normalizedQuantity;
                        const nextQuantity =
                            stockLimit !== undefined
                                ? Math.min(mergedQuantity, stockLimit)
                                : mergedQuantity;

                        return {
                            items: state.items.map((item) =>
                                item.id === product.id
                                    ? // Spread the current product so a later catalog
                                      // change is picked up on repeated additions.
                                      { ...product, quantity: nextQuantity }
                                    : item
                            ),
                        };
                    }

                    const nextQuantity =
                        stockLimit !== undefined
                            ? Math.min(normalizedQuantity, stockLimit)
                            : normalizedQuantity;

                    return {
                        items: [...state.items, { ...product, quantity: nextQuantity }],
                    };
                });
            },
            removeFromCart: (productId) => {
                set((state) => ({
                    items: state.items.filter((item) => item.id !== productId),
                }));
            },
            updateQuantity: (productId, quantity) => {
                if (quantity <= 0) {
                    set((state) => ({
                        items: state.items.filter((item) => item.id !== productId),
                    }));
                    return;
                }
                set((state) => ({
                    items: state.items.map((item) => {
                        if (item.id !== productId) {
                            return item;
                        }

                        // Items that are now out of stock cannot have their
                        // quantity increased or be kept orderable.
                        if (item.stock !== undefined && item.stock <= 0) {
                            return item;
                        }

                        const stockLimit =
                            item.stock !== undefined && item.stock > 0
                                ? item.stock
                                : undefined;
                        const nextQuantity =
                            stockLimit !== undefined
                                ? Math.min(quantity, stockLimit)
                                : quantity;

                        return { ...item, quantity: nextQuantity };
                    }),
                }));
            },
            clearCart: () => {
                set({
                    items: [],
                });
            },
            getTotalItems: () => {
                return get().items.reduce((total, item) => total + item.quantity, 0);
            },
            getSubtotal: () => {
                return get().items.reduce(
                    (total, item) => total + item.price * item.quantity, 0
                );
            },
        }),
        {
            name: "saatwash-cart",
            storage: createJSONStorage(() => safeStorage),
            merge: (persistedState, currentState) => {
                const typedState = persistedState as Partial<CartState> | undefined;

                if (!typedState?.items || !Array.isArray(typedState.items)) {
                    return currentState;
                }

                const reconciledItems = typedState.items
                    .map(reconcileItem)
                    .filter((item): item is CartItem => item !== null);

                return {
                    ...currentState,
                    ...typedState,
                    items: reconciledItems,
                };
            },
        }
    )
);