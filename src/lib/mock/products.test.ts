import { describe, it, expect } from 'vitest';
import { products } from './products';

describe('products mock data', () => {
  it('contains products', () => {
    expect(products.length).toBeGreaterThan(0);
  });

  it('has unique product IDs', () => {
    const ids = products.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has valid product types', () => {
    for (const product of products) {
      expect(['washing-machine', 'machine-board']).toContain(product.type);
    }
  });

  it('has valid product categories', () => {
    for (const product of products) {
      expect(['home', 'business', 'replacement']).toContain(product.category);
    }
  });

  it('has positive prices', () => {
    for (const product of products) {
      expect(product.price).toBeGreaterThan(0);
    }
  });

  it('has image paths', () => {
    for (const product of products) {
      expect(product.image).toBeTruthy();
    }
  });
});
