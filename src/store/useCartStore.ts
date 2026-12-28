import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, CartItemsById, Product } from '../types/shop';

interface CartState {
  items: CartItemsById;
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

function omitItem(items: CartItemsById, productId: number): CartItemsById {
  const { [productId]: _removed, ...rest } = items;
  return rest;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: {},

      addItem: (product) =>
        set((state) => {
          const existing = state.items[product.id];
          const nextQuantity = existing ? existing.quantity + 1 : 1;

          return {
            items: {
              ...state.items,
              [product.id]: {
                product,
                quantity: nextQuantity,
              },
            },
          };
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: omitItem(state.items, productId),
        })),

      updateQuantity: (productId, quantity) =>
        set((state) => {
          const existing = state.items[productId];
          if (!existing) return state;

          if (quantity <= 0) {
            return { items: omitItem(state.items, productId) };
          }

          return {
            items: {
              ...state.items,
              [productId]: {
                ...existing,
                quantity,
              },
            },
          };
        }),

      clearCart: () => set({ items: {} }),
    }),
    {
      name: 'mini-shop-cart',
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

let cachedItemsRef: CartItemsById | null = null;
let cachedItemsList: CartItem[] = [];

export const selectCartItemsList = (state: CartState): CartItem[] => {
  if (state.items !== cachedItemsRef) {
    cachedItemsRef = state.items;
    cachedItemsList = Object.values(state.items);
  }
  return cachedItemsList;
};

export const selectCartCount = (state: CartState): number =>
  Object.values(state.items).reduce((sum, item) => sum + item.quantity, 0);

export const selectCartTotal = (state: CartState): number =>
  Object.values(state.items).reduce((sum, item) => sum + item.product.price * item.quantity, 0);
