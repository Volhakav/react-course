import { Link } from 'react-router-dom';
import { selectCartItemsList, selectCartTotal, useCartStore } from '../store/useCartStore';
import type { CartItem } from '../types/shop';

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

function CartItemRow({ item, onUpdateQuantity, onRemove }: CartItemRowProps) {
  const { product, quantity } = item;

  return (
    <li className="cart-row">
      <div>
        <strong>{product.title}</strong> — ${product.price.toFixed(2)}
      </div>

      <div className="cart-controls">
        <button
          type="button"
          aria-label={`Decrease quantity of ${product.title}`}
          onClick={() => onUpdateQuantity(product.id, quantity - 1)}
        >
          −
        </button>
        <span data-testid={`qty-${product.id}`}>{quantity}</span>
        <button
          type="button"
          aria-label={`Increase quantity of ${product.title}`}
          onClick={() => onUpdateQuantity(product.id, quantity + 1)}
        >
          +
        </button>
        <button type="button" onClick={() => onRemove(product.id)}>
          Remove
        </button>
      </div>
    </li>
  );
}

export function CartPage() {
  const cartItems = useCartStore(selectCartItemsList);
  const total = useCartStore(selectCartTotal);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);

  if (cartItems.length === 0) {
    return (
      <section>
        <h1>Your cart is empty</h1>
        <Link to="/">Back to catalog</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Cart</h1>
      <ul className="cart-list">
        {cartItems.map((item) => (
          <CartItemRow
            key={item.product.id}
            item={item}
            onUpdateQuantity={updateQuantity}
            onRemove={removeItem}
          />
        ))}
      </ul>

      <div className="cart-footer">
        <strong>Total: ${total.toFixed(2)}</strong>
        <button type="button" onClick={clearCart}>
          Clear cart
        </button>
      </div>
    </section>
  );
}
