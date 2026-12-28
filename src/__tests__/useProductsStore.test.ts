import { beforeEach, describe, expect, it } from 'vitest';
import { useProductsStore } from '../store/useProductsStore';
import type { Product } from '../types/shop';

const sampleProducts: Product[] = [
  {
    id: 1,
    title: 'Wireless Headphones',
    price: 79.99,
    description: 'Test product',
    category: 'electronics',
    image: 'https://example.com/img.png',
  },
];

describe('useProductsStore', () => {
  beforeEach(() => {
    useProductsStore.setState({
      items: [],
      status: 'idle',
      error: null,
    });
  });

  it('transitions through loading and success states with products', () => {
    useProductsStore.getState().setLoading();
    expect(useProductsStore.getState().status).toBe('loading');
    expect(useProductsStore.getState().error).toBeNull();

    useProductsStore.getState().setProducts(sampleProducts);
    const state = useProductsStore.getState();
    expect(state.status).toBe('success');
    expect(state.items).toEqual(sampleProducts);
    expect(state.error).toBeNull();
  });

  it('records error message when loading fails', () => {
    useProductsStore.getState().setError('Network error');
    const state = useProductsStore.getState();
    expect(state.status).toBe('error');
    expect(state.error).toBe('Network error');
  });
});
