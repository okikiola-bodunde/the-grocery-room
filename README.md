# The Grocery Room

React + Vite landing page for The Grocery Room, a Nigerian raw foodstuff and grocery package business.

## Getting started

- Install Node.js (LTS).
- Run `npm install`.
- Run `npm run dev` and open the local URL shown by Vite.
- Run `npm run lint` for static checks.
- Run `npm run build` to make the production site in `dist/`.
- Run `npm run preview` to preview the production build locally.

## Project files

- `src/components/` contains the page sections.
- `src/data/` contains editable business details and package video links.
- `src/styles.css` contains responsive styling and motion details.
- `public/brand/` contains the supplied logo artwork exported from PDFs.
- `ARCHITECTURE.md` describes the structure and decisions.
- `CLAUDE.md` and `AGENTS.md` give coding assistants project instructions.

## Package TikTok videos

Add standard TikTok share URLs in `src/data/packageVideos.js`. The matching package button will load the corresponding official TikTok player. Until a link is provided, the video area clearly asks for it.

## Category photography

Category images and their source links are managed in `src/data/categoryImages.js`. The current grain, oil, and spice photos are from Unsplash and are listed there with photographer credits. Replace the image URLs and alt text when using approved local product photography.

## Launch details to confirm

Confirm the exact delivery areas and business delivery terms before launch. Package contents remain to be confirmed with each order. Replace the remote Unsplash photography with locally managed brand photography when available.


