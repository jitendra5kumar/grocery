# Anil Super Shopee — Online Grocery Storefront

A modern, responsive Next.js (App Router) e-commerce frontend for **Anil Super Shopee**, a South Indian grocery & supermarket located in Mohammadpur, R.K. Puram, New Delhi.

## Tech Stack
- **Next.js** (App Router) & **React**
- **Tailwind CSS**
- **Redux Toolkit** (`@reduxjs/toolkit`, `react-redux`) with `localStorage` persistence
- **Lucide React** icons

## Running Locally
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Updating Store Data Before Going Live
1. **Product Catalogue & Prices** — Edit `data/products.js` to replace the sample inventory, prices, and pack sizes with actual store data, then set `PRICES_ARE_SAMPLE = false` to remove the indicative price notices and publish `Offer` schema markup.
2. **Store Details & Opening Hours** — Edit `data/site.js` to set your production domain (`NEXT_PUBLIC_SITE_URL`), exact map coordinates, and verified opening hours (`hours.verified = true`, `hours.opens = "08:00"`).
3. **Customer Testimonials** — Replace sample quotes in `data/testimonials.js` with genuine Google reviews and set `TESTIMONIALS_ARE_SAMPLE = false`.
4. **Product Images** — Replace files in `public/images/products/`, `public/images/categories/`, and `public/images/hero/` with your own store photography.
