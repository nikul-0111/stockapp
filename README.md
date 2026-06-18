# QuickStock (Frontend)

React + TypeScript + Vite + Tailwind frontend for the QuickStock shop-owner
app — browse a live catalog, build a cart, and check out by picking a
1/2/5-hour delivery slot.

## Stack

- React 18 + TypeScript
- Vite (dev server + build)
- React Router v6
- Tailwind CSS (custom theme — see `tailwind.config.js`)
- Axios (cookie-based auth against the backend)
- Cart state via React Context, persisted to `localStorage`

## Project structure

```
src/
  api/             axios instance + one file per backend resource (auth, product, order, category)
  context/         AuthContext (who's logged in) and CartContext (shopping cart)
  hooks/           useAuth / useCart — thin wrappers around the contexts above
  types/           TypeScript types mirroring the backend's API contracts
  components/
    common/        Button, Input, Loader, Badge
    layout/        Navbar, Footer, MainLayout
    product/       ProductCard
    cart/          CartItem
    order/         DeliverySlotSelector (the core UX), OrderStatusTimeline
    routes/        ProtectedRoute
  pages/           one file per route (auth/, Dashboard, Catalog, ProductDetail,
                    Cart, Checkout, OrderHistory, OrderTracking, NotFound)
  App.tsx          route definitions
  main.tsx         app entrypoint (providers + router)
```

## Setup

```bash
cp .env.example .env     # VITE_API_BASE_URL — defaults to /api, proxied to the backend in dev
npm install
npm run dev               # http://localhost:5173
```

The Vite dev server proxies `/api/*` to `http://localhost:5000` (see
`vite.config.ts`), so make sure the backend is running on port 5000 — or
update both the proxy target and `VITE_API_BASE_URL` if it lives elsewhere.

Production build:

```bash
npm run build    # outputs to dist/
npm run preview  # serve the production build locally
```

## Design notes

The visual system is deliberately not generic Tailwind defaults: a deep
"ledger blue" carries structure and trust, a vermilion accent is reserved
only for urgency (the fastest delivery option), and SKUs/prices/order IDs
use a monospace face since this is a data-heavy B2B tool, not a consumer
storefront. The delivery slot picker on the checkout page is styled like a
torn ticket stub — the one deliberately distinctive element, because picking
the delivery window is the actual reason this product exists.

## What's intentionally left as a next step

This covers the shop-owner side end-to-end (register → browse → cart →
checkout with delivery slot → track order → order history → dashboard).
Not built here, since they're separate user-facing apps: a supplier/admin
dashboard (managing stock, moving orders through their status lifecycle),
and a delivery partner app. The backend already exposes the endpoints both
would need.
