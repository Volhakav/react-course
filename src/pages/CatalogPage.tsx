import { useEffect } from 'react';
import productsData from '../data/products.json';
import { useCartStore } from '../store/useCartStore';
import { useProductsStore } from '../store/useProductsStore';
import type { Product } from '../types/shop';

export function CatalogPage() {
  const items = useProductsStore((s) => s.items);
  const status = useProductsStore((s) => s.status);
  const error = useProductsStore((s) => s.error);
  const setLoading = useProductsStore((s) => s.setLoading);
  const setProducts = useProductsStore((s) => s.setProducts);
  const setError = useProductsStore((s) => s.setError);

  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    setLoading();
    try {
      setProducts(productsData as Product[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load products');
    }
  }, [setLoading, setProducts, setError]);

  if (status === 'loading') {
    return <p>Loading products...</p>;
  }

  if (status === 'error') {
    return <p role="alert">Error: {error}</p>;
  }

  return (
    <section>
      <h1>Catalog</h1>
      <div className="product-grid">
        {items.map((product) => (
          <article key={product.id} className="product-card">
            <img src={product.image} alt={product.title} />
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <div className="product-footer">
              <strong>${product.price.toFixed(2)}</strong>
              <button type="button" onClick={() => addItem(product)}>
                Add to cart
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
