import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';
import { useCartStore } from './store/useCartStore';
import { useProductsStore } from './store/useProductsStore';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: {} });
    useProductsStore.setState({ items: [], status: 'idle', error: null });
  });

  it('renders the catalog heading and brand link', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /catalog/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /mini-shop/iu })).toBeInTheDocument();
  });
});
