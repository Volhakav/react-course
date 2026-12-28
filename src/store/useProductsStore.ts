import { create } from 'zustand';
import type { AsyncStatus, Product } from '../types/shop';

interface ProductsState {
  items: Product[];
  status: AsyncStatus;
  error: string | null;
  setProducts: (items: Product[]) => void;
  setLoading: () => void;
  setError: (message: string) => void;
}

export const useProductsStore = create<ProductsState>((set) => ({
  items: [],
  status: 'idle',
  error: null,

  setProducts: (items) =>
    set({
      items,
      status: 'success',
      error: null,
    }),

  setLoading: () =>
    set({
      status: 'loading',
      error: null,
    }),

  setError: (message) =>
    set({
      status: 'error',
      error: message,
    }),
}));
