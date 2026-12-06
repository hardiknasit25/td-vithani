# TD Vithani — Corporate, Brand Portfolio & Open Seller Website

> **Project Type:** Frontend-Only Corporate Website, Multi-Brand Portfolio, Product Information Showcase & Open Seller Registration Portal (deployable directly on Vercel with zero backend required).

## Visual Identity & Fonts
- **Palette:** Warm Editorial Luxury (`#FAF7F2` Ivory, `#F2EBE1` Sand, `#E8DED0` Border, `#1E1815` Espresso, `#9E6343` Terracotta Bronze, `#D8BE9E` Champagne)
- **Headings:** `Playfair Display` (self-hosted via `@fontsource/playfair-display`)
- **Body, Navigation & Buttons:** `Plus Jakarta Sans` (self-hosted via `@fontsource/plus-jakarta-sans`)

## Routes
- `/` — Editorial Home Page
- `/about-us` — Company Overview, Mission, Vision & Core Values
- `/brands` & `/brands/:brandSlug` — Dynamic Multi-Brand Portfolio & Brand Details
- `/products` & `/products/:slug` — Product Information Showcase & External "Where to Buy" Links (no cart/checkout)
- `/market-presence` — Official Shopping Website & External Marketplaces
- `/become-a-seller` — Open 5-Section Seller Registration Application (`mailto:` & copyable summary)
- `/business-partnerships` — Wholesale, Distribution & Corporate Partnership Enquiries
- `/investor-relations` — Investor & Corporate Relations Enquiries
- `/news` & `/news/:articleSlug` — News & Updates
- `/contact-us` — Corporate Contact Directory & Categorized Enquiry Form
- `/privacy-policy`, `/terms-and-conditions`, `/seller-terms`, `/cookie-policy`

## Customizing Content & Google Sheets Forms
- Edit **`src/config/company.ts`** to update your legal entity details, emails, phone/address, brands, products, marketplaces, and news posts.
- **Save Form Submissions to Google Sheets:** Follow **[GOOGLE_SHEETS_SETUP.md](./GOOGLE_SHEETS_SETUP.md)** and set `VITE_GOOGLE_SHEETS_WEBHOOK_URL` in Vercel Environment Variables (or paste it in `src/config/company.ts`). Without a webhook URL, forms gracefully fall back to client-side `mailto:` + Copy Summary.

## Deploying on Vercel
This repo includes **`vercel.json`** with SPA fallback rewrites so every route works on direct refresh.

1. Go to [vercel.com](https://vercel.com) → **Add New Project** → import `hardiknasit25/td-vithani`.
2. Keep defaults:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. *(Optional)* Add `VITE_GOOGLE_SHEETS_WEBHOOK_URL` under **Environment Variables** to save all form entries straight into Google Sheets.
4. Click **Deploy**.

## Local Development

```bash
npm install
npm run dev
npm run build
npm run lint
```
