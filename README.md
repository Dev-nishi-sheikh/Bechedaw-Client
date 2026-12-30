# Bechedaw Client

Responsive marketplace frontend built with Next.js App Router, TypeScript, and React.

## Local development

1. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_API_URL` (defaults to the local API).
2. Run `npm install` and `npm run dev`.
3. Open `http://localhost:3000`.

The client includes browse/search, listing details and checkout initiation, registration/login, seller applications, and role dashboards for buyers, sellers, and admins. Buyer dashboards include orders, payment history, reviews, wishlist, and profile. Admin dashboards include user role/ban controls and listing/seller moderation. Dashboards use the API as their data source. Listing and profile images plus seller documents upload through the API; seller documents are private. Payment callbacks and payment verification are handled by the API.

## Scripts

- `npm run dev` — local development
- `npm run lint` — ESLint
- `npx tsc --noEmit` — TypeScript check
- `npm run build` — production build

The API and Render/Vercel deployment preparation are documented in `../server/README.md`. Live payments and uploads require server-side SSLCommerz and Cloudinary credentials.
