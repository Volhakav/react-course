import { Link } from 'react-router-dom';
import { selectCartCount, selectCartTotal, useCartStore } from '../store/useCartStore';

export function CartSummary() {
  const count = useCartStore(selectCartCount);
  const total = useCartStore(selectCartTotal);

  return (
    <aside className="cart-summary" aria-label="Cart summary">
      <div>
        <strong>Cart:</strong> <span data-testid="cart-count">{count}</span>{' '}
        {count === 1 ? 'item' : 'items'}
      </div>
      <div>
        <strong>Total:</strong> $<span data-testid="cart-total">{total.toFixed(2)}</span>
      </div>
      <Link to="/cart">Open cart</Link>
    </aside>
  );
}
