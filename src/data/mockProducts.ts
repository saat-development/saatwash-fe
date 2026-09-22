import type { ProductCategory, ProductDetail } from '@/types/product';

/**
 * Offline fallback catalog, shaped exactly like the saatmenu-integration
 * responses (ProductSummaryDto / ProductDetailsDto). Used only when the
 * real API is unreachable, so the storefront still has something to show.
 * Content mirrors the original pre-saatmenu mock catalog (src/lib/mock/products.ts)
 * so the same familiar products/images appear when offline.
 */
export const MOCK_CATEGORIES: ProductCategory[] = [
  { id: 'cat-home', name: 'Home' },
  { id: 'cat-business', name: 'Business' },
  { id: 'cat-replacement', name: 'Replacement Boards' },
];

/** True when `id` belongs to the offline sample catalog rather than a real product. */
export function isMockProductId(id: string): boolean {
  return MOCK_PRODUCTS.some((product) => product.id === id);
}

export const MOCK_PRODUCTS: ProductDetail[] = [
  {
    id: 'wm-home-001',
    name: 'Smart Washing Machine 10kg',
    description: 'Energy efficient washing machine suitable for home laundry.',
    price: 899,
    currency: 'USD',
    categoryId: 'cat-home',
    categoryName: 'Home',
    image: '/images/products/home-washing-machine.png',
    images: ['/images/products/home-washing-machine.png'],
    isAvailable: true,
    productType: 'Washing Machine',
    brand: 'SAAT Wash',
    specifications: {
      Capacity: '10 KG',
      Feature: 'Smart control, Energy efficient',
    },
    variants: [
      {
        id: 'wm-home-001-default',
        name: 'Standard',
        sku: 'WM-HOME-001',
        price: 899,
        isDefault: true,
        isActive: true,
      },
    ],
  },
  {
    id: 'wm-home-002',
    name: 'Modern Washing Machine',
    description: 'Modern and efficient washing machine designed for comfortable home laundry.',
    price: 749,
    currency: 'USD',
    categoryId: 'cat-home',
    categoryName: 'Home',
    image: '/images/products/home-washing-machine-2.png',
    images: ['/images/products/home-washing-machine-2.png'],
    isAvailable: true,
    productType: 'Washing Machine',
    brand: 'SAAT Wash',
    specifications: {
      Capacity: '8 KG',
      Feature: 'Quick wash, Low noise',
    },
    variants: [
      {
        id: 'wm-home-002-default',
        name: 'Standard',
        sku: 'WM-HOME-002',
        price: 749,
        isDefault: true,
        isActive: true,
      },
    ],
  },
  {
    id: 'wm-home-003',
    name: 'Smart Home Washing Machine',
    description: 'Smart washing machine for efficient everyday family laundry.',
    price: 899,
    currency: 'USD',
    categoryId: 'cat-home',
    categoryName: 'Home',
    image: '/images/products/home-washing-machine-3.png',
    images: ['/images/products/home-washing-machine-3.png'],
    isAvailable: true,
    productType: 'Washing Machine',
    brand: 'SAAT Wash',
    specifications: {
      Capacity: '10 KG',
      Feature: 'Smart control, Energy efficient',
    },
    variants: [
      {
        id: 'wm-home-003-default',
        name: 'Standard',
        sku: 'WM-HOME-003',
        price: 899,
        isDefault: true,
        isActive: true,
      },
    ],
  },
  {
    id: 'wm-business-001',
    name: 'Commercial Washing Machine 25kg',
    description: 'Heavy duty washing machine designed for laundry businesses.',
    price: 2500,
    currency: 'USD',
    categoryId: 'cat-business',
    categoryName: 'Business',
    image: '/images/products/business-washing-machine.png',
    images: ['/images/products/business-washing-machine.png'],
    isAvailable: true,
    productType: 'Washing Machine',
    brand: 'SAAT Wash',
    specifications: {
      Capacity: '25 KG',
      Feature: 'Commercial grade, Heavy duty',
    },
    variants: [
      {
        id: 'wm-business-001-default',
        name: 'Standard',
        sku: 'WM-BIZ-001',
        price: 2500,
        isDefault: true,
        isActive: true,
      },
    ],
  },
  {
    id: 'board-samsung-001',
    name: 'Samsung Washing Machine Control Board',
    description: 'Replacement electronic board for Samsung washing machines.',
    price: 120,
    currency: 'USD',
    categoryId: 'cat-replacement',
    categoryName: 'Replacement Boards',
    image: '/images/products/samsung-board.png',
    images: ['/images/products/samsung-board.png'],
    isAvailable: true,
    productType: 'Machine Board',
    brand: 'Samsung',
    specifications: {
      Compatibility: 'OEM compatible',
      Feature: 'Circuit tested, Replacement board',
    },
    variants: [
      {
        id: 'board-samsung-001-default',
        name: 'Standard',
        sku: 'BOARD-SAM-001',
        price: 120,
        isDefault: true,
        isActive: true,
      },
    ],
  },
  {
    id: 'board-lg-001',
    name: 'LG Washing Machine Main Board',
    description: 'Original replacement board for LG washing machines.',
    price: 150,
    currency: 'USD',
    categoryId: 'cat-replacement',
    categoryName: 'Replacement Boards',
    image: '/images/products/lg-board.png',
    images: ['/images/products/lg-board.png'],
    isAvailable: true,
    productType: 'Machine Board',
    brand: 'LG',
    specifications: {
      Compatibility: 'OEM compatible',
      Feature: 'Stable performance, Replacement board',
    },
    variants: [
      {
        id: 'board-lg-001-default',
        name: 'Standard',
        sku: 'BOARD-LG-001',
        price: 150,
        isDefault: true,
        isActive: true,
      },
    ],
  },
];
