// Legacy fixture kept only for lib/mock/products.test.ts. The app itself now
// fetches real products from the SaatMenu API — see src/services/product.service.ts.
import homeWashingMachine from '@/assets/images/products/home-washing-machine.png';
import homeWashingMachine2 from '@/assets/images/products/home-washing-machine-2.png';
import homeWashingMachine3 from '@/assets/images/products/home-washing-machine-3.png';
import businessWashingMachine from '@/assets/images/products/business-washing-machine.png';
import samsungBoard from '@/assets/images/products/samsung-board.png';
import lgBoard from '@/assets/images/products/lg-board.png';

interface MockProduct {
  id: string;
  name: string;
  description: string;
  type: 'washing-machine' | 'machine-board';
  category: 'home' | 'business' | 'replacement';
  brand?: string;
  price: number;
  currency: string;
  image: string;
  rating?: number;
  reviews?: number;
  stock?: number;
  specs?: string[];
}

export const products: MockProduct[] = [
  {
    id: 'wm-home-001',
    name: 'Smart Washing Machine 10kg',
    description: 'Energy efficient washing machine suitable for home laundry.',
    type: 'washing-machine',
    category: 'home',
    brand: 'SAAT Wash',
    price: 899,
    currency: 'USD',
    image: homeWashingMachine,
    rating: 4.8,
    reviews: 25,
    stock: 10,
    specs: ['Smart control', 'Energy efficient', '10kg capacity'],
  },
  {
    id: 'wm-home-002',
    name: 'Modern Washing Machine',
    description: 'Modern and efficient washing machine designed for comfortable home laundry.',
    type: 'washing-machine',
    category: 'home',
    brand: 'SAAT Wash',
    price: 749,
    currency: 'USD',
    image: homeWashingMachine2,
    rating: 4.6,
    reviews: 18,
    stock: 12,
    specs: ['Quick wash', 'Low noise', '8kg capacity'],
  },
  {
    id: 'wm-home-003',
    name: 'Smart Home Washing Machine',
    description: 'Smart washing machine for efficient everyday family laundry.',
    type: 'washing-machine',
    category: 'home',
    brand: 'SAAT Wash',
    price: 899,
    currency: 'USD',
    image: homeWashingMachine3,
    rating: 4.8,
    reviews: 16,
    stock: 8,
    specs: ['Smart control', 'Energy efficient', '10kg capacity'],
  },
  {
    id: 'wm-business-001',
    name: 'Commercial Washing Machine 25kg',
    description: 'Heavy duty washing machine designed for laundry businesses.',
    type: 'washing-machine',
    category: 'business',
    brand: 'SAAT Wash',
    price: 2500,
    currency: 'USD',
    image: businessWashingMachine,
    rating: 4.9,
    reviews: 18,
    stock: 5,
    specs: ['Commercial grade', 'Heavy duty', '25kg capacity'],
  },
  {
    id: 'board-samsung-001',
    name: 'Samsung Washing Machine Control Board',
    description: 'Replacement electronic board for Samsung washing machines.',
    type: 'machine-board',
    category: 'replacement',
    brand: 'Samsung',
    price: 120,
    currency: 'USD',
    image: samsungBoard,
    rating: 4.7,
    reviews: 12,
    stock: 20,
    specs: ['OEM compatible', 'Circuit tested', 'Replacement board'],
  },
  {
    id: 'board-lg-001',
    name: 'LG Washing Machine Main Board',
    description: 'Original replacement board for LG washing machines.',
    type: 'machine-board',
    category: 'replacement',
    brand: 'LG',
    price: 150,
    currency: 'USD',
    image: lgBoard,
    rating: 4.6,
    reviews: 9,
    stock: 15,
    specs: ['OEM compatible', 'Stable performance', 'Replacement board'],
  },
];
