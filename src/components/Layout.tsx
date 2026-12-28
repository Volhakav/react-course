import { Link, NavLink, Outlet } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { CartSummary } from './CartSummary';

export function Layout() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="brand">
          Mini-shop
        </Link>

        <nav aria-label="Main navigation" className="nav-links">
          <NavLink to="/" end>
            Catalog
          </NavLink>
          <NavLink to="/cart">Cart</NavLink>
        </nav>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          data-testid="theme-toggle"
        >
          Theme: {theme === 'light' ? 'Light' : 'Dark'}
        </button>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <CartSummary />
    </div>
  );
}
