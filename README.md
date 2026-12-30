# Bechedaw Client

Next.js App Router frontend for Bechedaw.com, the community marketplace for pre-owned goods in Bangladesh.

## Live URL

https://bechedaw-client-ten-swart.vercel.app

The client calls the API using `NEXT_PUBLIC_API_URL`. Set it in Vercel to `https://bechedaw-api-70a6.onrender.com/api` (and in `.env.local` for local development). No MongoDB URI, auth secret, Gemini key, Cloudinary secret, or SSLCommerz secret belongs in this project.

## Features

- Responsive home page, browse and category pages, listing details, About, Contact, guidelines, account forms, and custom not-found page.
- Shared responsive navigation with role-aware dashboard link and a mobile menu.
- Backend-driven search for text, category, location, condition, min/max price, sort, and pagination.
- Buyer, approved seller, and admin dashboards with loading/empty/error states and data visualizations.
- Seller application and private document upload, listing image upload, order workflow, review, save-for-later wishlist actions, and payment history screens.
- Bechedaw Assistant chat UI.

## Development

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Set `NEXT_PUBLIC_API_URL=http://localhost:4000/api` in `.env.local` when using the local API.

## Checks

```sh
npm run lint
npx tsc --noEmit
npm run build
```

## Packages

Runtime: `next`, `react`, `react-dom`, `framer-motion`, `lucide-react`.
Development: `typescript`, `eslint`, `eslint-config-next`, `tailwindcss`, `@tailwindcss/turbopack`, and React/Node type packages.
