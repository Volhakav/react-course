import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CartSummary } from '../components/CartSummary';
import { CartPage } from '../pages/CartPage';
import { CatalogPage } from '../pages/CatalogPage';
import { useCartStore } from '../store/useCartStore';
import { useProductsStore } from '../store/useProductsStore';

function resetShopState() {
  localStorage.clear();
  useCartStore.setState({ items: {} });
  useProductsStore.setState({ items: [], status: 'idle', error: null });
}

describe('Catalog and CartSummary', () => {
  beforeEach(resetShopState);

  it('adds a product from catalog and updates CartSummary', () => {
    render(
      <MemoryRouter>
        <CatalogPage />
        <CartSummary />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('cart-count')).toHaveTextContent('0');
    fireEvent.click(screen.getAllByRole('button', { name: /add to cart/iu })[0]);

    expect(screen.getByTestId('cart-count')).toHaveTextContent('1');
    expect(screen.getByTestId('cart-total')).toHaveTextContent('79.99');
  });
});

describe('CartPage interactions', () => {
  beforeEach(resetShopState);

  it('adjusts quantities and clears cart', () => {
    render(
      <MemoryRouter>
        <CatalogPage />
        <CartPage />
      </MemoryRouter>,
    );

    expect(screen.getByText(/your cart is empty/iu)).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: /add to cart/iu })[0]);
    expect(screen.getByTestId('qty-1')).toHaveTextContent('1');

    fireEvent.click(screen.getByRole('button', { name: /increase quantity/iu }));
    expect(screen.getByText(/total: \$159\.98/iu)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /decrease quantity/iu }));
    expect(screen.getByTestId('qty-1')).toHaveTextContent('1');

    fireEvent.click(screen.getByRole('button', { name: /clear cart/iu }));
    expect(screen.getByText(/your cart is empty/iu)).toBeInTheDocument();
  });
});
