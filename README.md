# TD Vithani — Corporate, Brand Portfolio & Open Seller Platform

> **Project Type:** Corporate Website, Multi-Brand Portfolio, Product Information Showcase & Open Seller Registration Platform (NOT an e-commerce checkout site).

## Architecture Summary

### 1. Public Corporate Website (`src/`)
- **Framework:** React `^19.3.1` + TypeScript `~7.0.2` + React Router v7 (`react-router-dom`) + Vite `^8.4.0`
- **Styling & UI:** Tailwind CSS v4 + Radix UI / shadcn-style components (`button`, `card`, `badge`, `input`, `textarea`, `tabs`, `dialog`, `separator`)
- **Animations:** Framer Motion (`MotionConfig reducedMotion="user"`) + Lenis smooth scrolling
- **Forms & Validation:** React Hook Form + Zod (`@hookform/resolvers`)

#### Public Routes
- `/` — Editorial Home Page (Company Intro, Multi-Brand Portfolio, Featured Products, Market Presence, Seller & Partnership CTAs, News)
- `/about-us` — Company Overview, Mission, Vision, Business Approach & Core Values
- `/brands` & `/brands/:brandSlug` — Dynamic Multi-Brand Portfolio & Brand Detail Pages
- `/products` & `/products/:slug` — Product Showcase (Brand/Category/Search filtering + Product Details + External "Where to Buy" links; **no cart/checkout**)
- `/market-presence` — Official Shopping Website vs External Marketplaces (`Amazon`, `Flipkart`, `Meesho`, configurable `Nykaa`/`Purplle`/`Myntra`)
- `/become-a-seller` — Open 5-Section Seller Registration Application for individuals & businesses
- `/business-partnerships` — Dedicated B2B Wholesale, Distribution & Retail Chain Enquiry Page
- `/investor-relations` — Investor & Corporate Relations Channel
- `/news` & `/news/:articleSlug` — News & Corporate Updates
- `/contact-us` — Contact Directory & Categorized Enquiry Form
- `/privacy-policy`, `/terms-and-conditions`, `/seller-terms`, `/cookie-policy`, `*` (404)

### 2. Backend API & Database (`server/`)
- **Stack:** Node.js + Express 5 + TypeScript + Zod + Helmet + Express Rate Limit + Cookie-Parser
- **Database Support:**
  - Normalized MySQL 8.0+ schema in `server/src/database/schema.sql` with Sequelize connector (`server/src/database/sequelize.ts`)
  - Local JSON persistence (`server/data/db.json`) for zero-setup development (`DB_MODE=local`)
- **Admin Security:** `scrypt` password hashing, HMAC-SHA256 signed HTTP-only session cookie (`tdv_admin_session`), audit logs

### 3. Protected Admin Dashboard (`/admin` & `/admin/sellers`)
- Review & manage open Seller Applications (`pending`, `under_review`, `approved`, `rejected`, `more_info_required`), internal notes, and CSV export
- Manage Brands, Products, Marketplaces, Enquiries (Business/Investor/Contact), News Articles, and Company Settings dynamically

---

## Configuration & Running Locally

1. **Company Settings:** Edit `src/config/company.ts` or update live via `/admin` -> **News & Settings**.
2. **Backend Environment:** Copy `server/.env.example` to `server/.env` and set `DB_MODE=mysql` (with your MySQL credentials) or keep `DB_MODE=local` for local file persistence.

```bash
# Install root & server dependencies
npm install
npm --prefix server install

# Run backend API (http://localhost:4000)
npm run dev:server

# Run frontend dev server (http://localhost:5173)
npm run dev

# Build frontend & backend
npm run build
npm run build:server
npm run lint
```
