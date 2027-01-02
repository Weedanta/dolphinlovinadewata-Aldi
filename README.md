<div align="center">

<img src="public/brand/logo.png" alt="Dolphin Lovina Dewata logo" width="110" />

# Dolphin Lovina Dewata

The website of a sunrise dolphin tour operator in Lovina, North Bali.<br />
Visitors price their own trip and send the booking over WhatsApp. The operator edits packages and prices without a developer.

**[Visit the live site →](https://dolphinlovinadewata.com/en)**

![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres_+_RLS-3ECF8E?logo=supabase&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-4-6E9F18?logo=vitest&logoColor=white)

<img src=".github/screenshots/home.webp" alt="Home page: a traditional Balinese boat and dolphins at sunrise, with the starting price and booking buttons" width="100%" />

</div>

## About the project

The operator takes bookings on WhatsApp, and the price of a trip depends on several things at once: open or private boat, group size, extras, and where the guest is staying. The site does that arithmetic. A visitor answers four short steps, sees every line of the total, and opens WhatsApp with the whole order already written out. There is no account to create and nothing is charged online.

Behind it is a small admin panel where the operator changes packages, price tiers, add-ons, pickup areas and photos. A saved change goes live without a redeploy.

| Packages | Booking | Gallery |
|---|---|---|
| <img src=".github/screenshots/packages.webp" alt="Packages page showing a shared boat trip with its price" /> | <img src=".github/screenshots/booking.webp" alt="Trip builder on its first step, with the date picker open" /> | <img src=".github/screenshots/gallery.webp" alt="Photo gallery with activity filters" /> |

## Features

- **Trip builder.** Date, package and group size, pickup area, then add-ons. Prices follow the group-size tiers, and children aged five and under are free.
- **WhatsApp handoff.** The finished order becomes a readable message that the guest can still edit before sending.
- **Rooms.** A page for the operator's four beachfront rooms, with a filterable photo gallery. Room questions open WhatsApp with the dates and guest count ready to fill in, and the trip builder can ask for a room for the night before or the day of the trip.
- **Indonesian and English.** Every public page exists in both languages. The first visit is matched to the browser's language.
- **Admin panel.** Email and password login, bilingual fields, a price tier editor, and photo uploads that are compressed in the browser to 2 MB or less.
- **Search and sharing.** Per-page metadata, hreflang, an image sitemap, JSON-LD for the business and its trips, and a generated share image for each page.
- **Accessibility.** Skip link, labelled controls, and reduced-motion support.

## Engineering notes

**Prices are data, and they stay in sync.** The catalog is read from Supabase through a tagged cache. Saving in the admin panel expires that tag, so the next visit gets the new price in the cards, the trip builder, the page metadata and the structured data together.

```mermaid
flowchart LR
  A[Admin saves] --> B[Server Action<br/>checks admin, validates input]
  B --> C[(Supabase<br/>Row Level Security)]
  C --> D[Expire the catalog cache]
  D --> E[Next visit reads<br/>the new prices]
```

**The database decides who can write.** Admin writes run with the signed-in user's own session, and Row Level Security checks that user against an `admins` table. The app contains no service-role key, so a bug in the UI cannot get around the policies.

**An outage does not take the site down.** If Supabase cannot be reached and nothing is cached, the site serves a bundled copy of the catalog and logs a warning.

**Pricing is pure and tested.** [`lib/pricing.ts`](lib/pricing.ts) takes a selection and a catalog and returns line items, with no React or network involved. Vitest covers it along with validation, database row mapping, dates, currency formatting and the image compression search.

**The first paint is kept light.** The animation engine loads after hydration, which moved about 130 KB of JavaScript out of the critical path. The stylesheet is inlined, images are served as AVIF or WebP, and nothing above the fold waits for an animation to become visible.

**Layout lives in components.** Pages and sections are composed from small layout atoms such as `Stack`, `Grid` and `Container`, so spacing rules are defined once instead of being repeated in every page.

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router, Server Components, Server Actions), React 19 |
| Language | TypeScript in strict mode |
| Styling and motion | Tailwind CSS 4, Motion |
| Data, auth, storage | Supabase (Postgres, Row Level Security, Auth, Storage) |
| Testing and linting | Vitest, ESLint |
| Hosting | Vercel |

## Project structure

```
app/
  [locale]/           public site, in /id and /en
  admin/              admin panel
components/
  atoms/              layout and text primitives
  molecules/          small composed elements
  organisms/          stateful features such as the trip builder
  sections/           full page sections
  admin/              admin forms and tables
  providers/          locale, catalog, quote and motion context
content/              dictionaries, gallery, itinerary, reviews
lib/                  pricing, catalog, SEO, i18n, Supabase clients
supabase/migrations/  schema, policies and starting data
```

## Running it locally

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/Weedanta/dolphinlovinadewata-Aldi.git
cd dolphinlovinadewata-Aldi
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The public site runs without any setup, using the bundled catalog.

To use the admin panel, connect a Supabase project:

1. Apply the files in [`supabase/migrations`](supabase/migrations) in order.
2. Copy `.env.example` to `.env.local` and fill in the two values.
3. Add a user in Supabase Auth, then insert that user's id into the `admins` table.
4. Sign in at `/admin`.

| Variable | Needed for | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Admin, live catalog | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Admin, live catalog | Public key, limited by Row Level Security |
| `NEXT_PUBLIC_SITE_URL` | Production | Base address for canonical links and the sitemap |
| `GOOGLE_SITE_VERIFICATION` | Optional | Google Search Console token |

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm test` | Run the unit tests |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check types |

## Usage

This repository is public so the work can be read and reviewed. It has no open source licence, and the brand and photographs are not available for reuse.

Built by [Weedanta](https://github.com/Weedanta).
