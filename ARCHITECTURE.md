# Architecture

## Overview

This is a static, client-rendered React landing page served and bundled by Vite. There is no backend, checkout, customer database, or inventory integration in this first release. WhatsApp is the order handoff.

## Runtime flow

`index.html` mounts `src/main.jsx` into `#root`. `App.jsx` composes independent sections from `src/components/`. Business configuration is kept in `src/data/` so the WhatsApp number, delivery coverage copy, and TikTok package links can be changed without searching through the layout.

## Components

- `AnnouncementBar`: short brand message.
- `SiteHeader`: responsive navigation and primary WhatsApp action.
- `HeroSection`: core offer and first order action.
- `OfferSection`: foodstuff categories with image, alt text, photographer, and source metadata from `src/data/categoryImages.js`.
- `PackageSection`: package selection, contextual TikTok player, and custom package WhatsApp action.
- `RetailerSection`: wholesale enquiry path.
- `HowItWorksSection`: order steps.
- `ClosingSection` and `SiteFooter`: final call to action and footer.

## Decisions

- React with JavaScript and Vite keeps the site quick to develop and deploy as static assets.
- CSS handles small decorative motion; no animation runtime dependency is required for the restrained motion in this page.
- TikTok uses the official player URL format and receives only the configured public video ID.
- The source brand PDFs were rendered to PNG files in `public/brand/` for reliable browser use.
- Product photography is currently remote and replaceable. Category image URLs and their Unsplash source credits are managed in `src/data/categoryImages.js`; move approved images into `public/images/` when switching to local photography.
- No delivery times, payment methods, reviews, or package contents are asserted until the business confirms them.

## Future growth

When direct ecommerce begins, add a separate backend/API boundary for catalog, pricing, stock, customer details, payments, and order fulfillment. Keep the present WhatsApp order handoff until those business flows are ready.

