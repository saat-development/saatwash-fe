export type ProductType = "washing-machine" | "machine-board";

export type ProductCategory = "home" | "business" | "replacement";

export interface Product {
    id: string;
    name: string;
    description: string;
    type: ProductType;
    category: ProductCategory;
    brand?: string;
    price: number;
    currency: string;
    image: string;
    rating?: number;
    reviews?: number;
    stock?: number;
    capacity?: string;
    specs?: string[];
}

export interface ProductFilter {
    type: ProductType | "all";
    category: ProductCategory | "all";
}