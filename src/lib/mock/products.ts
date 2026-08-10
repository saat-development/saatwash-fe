import type { Product } from "@/types/product";

export const products: Product[] = [
    {
        id: "wm-home-001",
        name: "Smart Washing Machine 10kg",
        description:
            "Energy efficient washing machine suitable for home laundry.",
        type: "washing-machine",
        category: "home",
        brand: "SAAT Wash",
        price: 899,
        currency: "USD",
        image:
            "/images/products/home-washing-machine.png",
        rating: 4.8,
        reviews: 25,
        stock: 10,
    },
    {
        id: "wm-home-002",
        name: "Modern Washing Machine",
        description:
            "Modern and efficient washing machine designed for comfortable home laudry.",
        type: "washing-machine",
        category: "home",
        brand: "SAAT Wash",
        price: 749,
        currency: "USD",
        image: "/images/products/home-washing-machine-2.png",
        rating: 4.6,
        reviews: 18,
        stock: 12,
        
    },
    {
        id: "wm-home-003",
        name: "Smart Home Washing Machine",
        description:
            "Smart washing machine with efficient cleaning performance for everyday family laundry .",
            type: "washing-machine",
            category: "home",
            brand: "SAAT Wash",
            price: 899,
            currency: "USD",
            image: "/images/products/home-washing-machine-3.png",
            rating: 4.8,
            reviews: 16,
            stock: 8,
    },
    {
        id: "wm-business-001",
        name: "Commercial Washing Machine 25kg",
        description:
            "Heavy duty washing machine designed for laundry businesses.",
        type: "washing-machine",
        category: "business",
        brand: "SAAT Wash",
        price: 2500,
        currency: "USD",
        image:
            "/images/products/business-washing-machine.png",
        rating: 4.9,
        reviews: 18,
        stock: 5,
    },
    {
        id: "board-samsung-001",
        name: "Samsung Washing Machine Control Board",
        description:
            "Replacement electronic board for Samsung washing machines.",
        type: "machine-board",
        category: "replacement",
        brand: "Samsung",
        price: 120,
        currency: "USD",
        image:
            "/images/products/samsung-board.png",
        rating: 4.7,
        reviews: 12,
        stock: 20,
    },
    {
        id: "board-lg-001",
        name: "LG Washing Machine Main Board",
        description:
            "Original replacement board for LG washing machines.",
        type: "machine-board",
        category: "replacement",
        brand: "LG",
        price: 150,
        currency: "USD",
        image:
            "/images/products/lg-board.png",
        rating: 4.6,
        reviews: 9,
        stock: 15,
    }

];