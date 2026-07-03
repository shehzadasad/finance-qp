# Harvv Financing Website

The marketing website for Harvv Financing ("Factor Now, Pay Later"), a QisstPay B2B invoice-factoring and Pay in 4 offering. The site is built with Next.js and is fully driven by the Builder.io headless CMS: a catch-all page route renders visually composed pages, and a large library of reusable, industry-specific section components is registered with Builder so marketing teams can assemble and edit landing pages without code. The repository also includes a small Express + MySQL backend service that captures contact and consultation leads and forwards them to Customer.io.

## Tech Stack

### Frontend
- **Framework:** Next.js 14 (Pages Router), React 18
- **Headless CMS:** Builder.io (`@builder.io/react`, `@builder.io/sdk`, `@builder.io/dev-tools`)
- **Styling:** Tailwind CSS, MUI (Material UI) with Emotion, Headless UI, Heroicons
- **Carousels / gestures:** `react-slick` + `slick-carousel`, `swiper`, `react-swipeable`
- **Content rendering:** `dompurify` + `html-react-parser`
- **UX:** `notistack`, `react-loader-spinner`, `react-responsive`
- **Integrations:** Intercom messenger (`@intercom/messenger-js-sdk`), Google Analytics (gtag)
- **SEO / assets:** `next-sitemap`, `sharp`
- **Tooling:** ESLint (`eslint-config-next`), PostCSS, Tailwind

### Backend (`backend/`)
- **Runtime:** Node.js with Express
- **Database:** MySQL (`mysql2`)
- **Security / middleware:** `helmet`, `cors`, `express-rate-limit`, `dotenv`, `validator`
- **CRM:** Customer.io (customer create + event tracking)

## Features

- Builder.io-driven pages via a catch-all route (`pages/[...page].jsx`) using `getStaticProps` / `getStaticPaths` with Incremental Static Regeneration
- Root route redirects to `/home`; unknown, non-preview pages render a 404
- Extensive library of registered section components spanning many pages and industries, including Home, Pay in 4, Pricing, About Us, FAQs, Customer Support, Privacy Policy, Terms & Conditions, and PPA, plus industry landing pages (Solar, Retailer, Logistics, PowerSports, Technology, Healthcare, CPG, Construction, Agriculture, Automotive, Fashion, Hospitality, D2C Retail)
- SEO baked in: meta / OpenGraph / Twitter tags, JSON-LD `FinancialService` structured data, and generated `sitemap.xml` + `robots.txt`
- Intercom live chat and Google Analytics
- Contact and consultation forms that POST to the backend
- Backend REST endpoint `POST /api/emails/send-email` that validates input, stores leads in MySQL, and creates/updates customers and tracks events in Customer.io, secured with Helmet and a CORS allow-list

## Project Structure

```
finance-qp/
├── pages/
│   ├── _app.js, _document.js
│   ├── index.js               # Redirects to /home
│   ├── [...page].jsx          # Builder.io catch-all (SSG + ISR)
│   └── api/hello.js
├── components/
│   ├── common/                # Navbar, Footer, ContactUs
│   └── *-Components/          # Section components per page / industry
├── builder-registry.js        # Registers all custom components with Builder.io
├── backend/
│   ├── app.js                 # Express server bootstrap
│   ├── db.js                  # MySQL connection pool
│   ├── routes/emailRoutes.js  # /api/emails routes
│   ├── controllers/           # emailController (leads + Customer.io)
│   └── logs/logger.js
├── styles/globals.css         # Global / Tailwind styles
├── public/                    # Static assets, robots.txt, sitemap.xml
├── next.config.mjs
├── tailwind.config.js
├── postcss.config.mjs
├── next-sitemap.config.js
└── jsconfig.json
```

## Getting Started

### Prerequisites

- Node.js and npm
- A MySQL database and a Customer.io account (for the backend service)

### Frontend

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

Production build:

```bash
npm run build
npm run start
```

### Backend

The Express service lives in `backend/` and is started directly with Node:

```bash
node backend/app.js
```

Note: the backend dependencies (Express, `mysql2`, Helmet, etc.) are not listed in the root `package.json`; install them and provide the required environment variables before running the service.

## Available Scripts

- `npm run dev` - start the Next.js development server
- `npm run build` - build the production app
- `npm run start` - serve the production build
- `npm run lint` - run Next.js/ESLint
- `npm run sitemap` - generate the sitemap with `next-sitemap`

## Environment Variables

Referenced in the code (names only; do not commit real values):

### Frontend
- `NEXT_PUBLIC_BUILDER_API_KEY` - Builder.io public API key
- `NEXT_PUBLIC_API_URL` - base URL of the backend used by the contact / consultation forms

### Backend
- `PORT` - port the Express server listens on
- `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_DATABASE` - MySQL connection settings
- `CUSTOMER_IO_URL` - Customer.io tracking API base URL
- `CUSTOMER_IO_GET_CUSTOMERS_URL` - Customer.io customers lookup URL
- `CUSTOMER_IO_APP_API_KEY` - Customer.io App API bearer token
- `CUSTOMER_IO_SITE_ID`, `CUSTOMER_IO_API_KEY` - Customer.io Track API credentials

---

Author: [Shehzad Asadullah](https://github.com/shehzadasad)
