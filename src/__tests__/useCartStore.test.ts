import { beforeEach, describe, expect, it } from 'vitest';
import {
  selectCartCount,
  selectCartItemsList,
  selectCartTotal,
  useCartStore,
} from '../store/useCartStore';
import type { Product } from '../types/shop';

const headphones: Product = {
  id: 1,
  title: 'Wireless Headphones',
  price: 79.99,
  description: 'Over-ear headphones',
  category: 'electronics',
  image: 'https://example.com/headphones.png',
};

const mug: Product = {
  id: 5,
  title: 'Ceramic Coffee Mug',
  price: 16.5,
  description: 'Stoneware mug',
  category: 'home',
  image: 'https://example.com/mug.png',
};

function resetCart() {
  localStorage.clear();
  useCartStore.setState({ items: {} });
}

describe('useCartStore items and selectors', () => {
  beforeEach(resetCart);

  it('adds items, increments duplicates, and computes count and total', () => {
    useCartStore.getState().addItem(headphones);
    useCartStore.getState().addItem(headphones);
    useCartStore.getState().addItem(mug);

    const state = useCartStore.getState();
    expect(state.items[1]?.quantity).toBe(2);
    expect(state.items[5]?.quantity).toBe(1);
    expect(selectCartCount(state)).toBe(3);
    expect(selectCartTotal(state)).toBeCloseTo(79.99 * 2 + 16.5, 2);
  });

  it('keeps stable array reference from selectCartItemsList when unchanged', () => {
    useCartStore.getState().addItem(headphones);

    const state = useCartStore.getState();
    expect(selectCartItemsList(state)).toBe(selectCartItemsList(state));
    expect(selectCartItemsList(state)).toHaveLength(1);
  });
});

describe('useCartStore updates, removal, and persistence', () => {
  beforeEach(resetCart);

  it('updates quantity and removes item at zero or below', () => {
    useCartStore.getState().addItem(headphones);
    useCartStore.getState().updateQuantity(1, 4);
    expect(useCartStore.getState().items[1]?.quantity).toBe(4);

    useCartStore.getState().updateQuantity(1, 0);
    expect(useCartStore.getState().items[1]).toBeUndefined();
    expect(selectCartCount(useCartStore.getState())).toBe(0);
  });

  it('removes item, clears cart, and persists to localStorage', () => {
    useCartStore.getState().addItem(headphones);
    useCartStore.getState().addItem(mug);
    useCartStore.getState().removeItem(headphones.id);
    expect(useCartStore.getState().items[1]).toBeUndefined();

    const raw = localStorage.getItem('mini-shop-cart');
    expect(raw).not.toBeNull();

    useCartStore.getState().clearCart();
    expect(useCartStore.getState().items).toEqual({});
    expect(selectCartTotal(useCartStore.getState())).toBe(0);
  });
});
