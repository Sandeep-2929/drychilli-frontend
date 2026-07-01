# Dry Chilly Business - Next.js Frontend

This is the Next.js frontend application for the Dry Chilly wholesale/retail business. It is built using TypeScript, Tailwind CSS, Axios, and React Hooks.

## Features
- **Home Page**: Interactive hero banner, featured products, and CTA links.
- **Product Catalog**: Live search, filtering by spice level, and sorting by price/rating/stock.
- **Product Details**: Product specs, origin, stock status, spice badges, and quantity selectors.
- **Cart & Checkout**: Dynamic quantity controls, subtotal/total calculations, and checkout form.
- **Admin Center**: Management panel to add, edit, and delete products, plus a viewer for client orders.

## Configuration & Environment
The application accesses the backend API using the `NEXT_PUBLIC_BACKEND_URL` environment variable.
Create a `.env.local` file:
```bash
NEXT_PUBLIC_BACKEND_URL=http://localhost:7000
```

## Running Locally

1. Install Node.js 18+
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Run the Next.js development server:
   ```bash
   npm run dev -- -p 4000
   ```
4. Open [http://localhost:4000](http://localhost:4000) in your browser.

## Customization & Theme Colors
The styling utilizes a warm chili theme defined in `globals.css`:
- Background: Zinc-950 (`#09090b`)
- Foreground: Zinc-100 (`#f4f4f5`)
- Accents: Red, Orange, Yellow, and Maroon gradients.
