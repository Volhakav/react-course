## Decisions

- **State library:** Zustand — less boilerplate, built-in selective subscriptions via selectors, easy state reset in tests; pairs well with TanStack Query in Task 4.
- **Store shape:** Two separate stores (`useProductsStore` and `useCartStore`) with a `Record<number, CartItem>` dictionary for cart items — isolates cart persistence from catalog state and enables fast lookup, updates, and removal by product ID.
- **Products source:** Local `src/data/products.json` — fast, deterministic data with no network flakiness in unit and E2E tests.
- **Router:** React Router (`BrowserRouter` with `/` catalog and `/cart` routes inside a shared layout) — allows verifying cart summary persistence across route navigation in E2E tests.
- **Context vs Store (theme vs cart):** Theme (`light`/`dark`) is kept in React Context because it is a low-frequency, cross-cutting UI setting shared across the layout, where re-rendering consumers on toggle is acceptable. Cart state lives in Zustand because it changes more frequently and Context has no selective subscriptions (every consumer re-renders on any value change). Using a store with memoized/primitive selectors ensures partial updates so unrelated UI does not re-render.
- **Cart persistence:** Persisted `cart.items` to `localStorage` via Zustand `persist` middleware (`mini-shop-cart`) using `partialize` so only items (not actions) are stored across reloads.
- **Testing strategy:**
  - _Unit & component tests (Vitest + RTL):_ cover `useCartStore` (including selector reference stability for `selectCartItemsList` and `localStorage` persistence), `useProductsStore`, `ThemeContext` (`data-theme` updates via `useEffect`), `CatalogPage`, `CartSummary`, and `CartPage` (coverage: 95% statements / 95.29% lines).
  - _E2E tests (Playwright):_ `e2e/shop.spec.ts` runs against the built app and covers adding to cart, changing quantity (down to removal), cart persistence across route navigation and page reloads, and theme toggling.

- **Vite `base` path:** Fixed `base: '/react-course/'` in `vite.config.ts` — ensures built JS/CSS assets resolve correctly on GitHub Pages under the `/react-course/` subpath, matching `BrowserRouter`'s `basename={import.meta.env.BASE_URL}`.

> **2026-12-27 — Note:** `CHANGELOG.md` was again edited directly by the student (new entries added; the earlier note about direct edits is no longer in the file).
