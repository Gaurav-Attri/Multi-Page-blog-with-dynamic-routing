# Multi-page Blog with Dynamic Routing

Minimal Next.js (App Router) demo that renders a multi-page blog. Posts are sourced from a JSON data file and served via dynamic routes.

## Key points
- Built with Next.js app directory.
- Blog data: `app/blogs.json`.
- Dynamic post pages served from the `app/blog` route.
- Simple, component-driven layout under `app/components` and `app/layout.js`.

## Run
1. Install: `npm install`
2. Dev server: `npm run dev`
3. Build: `npm run build`

## Where to edit
- Post data: `app/blogs.json`
- Page entry: `app/page.jsx`
- Layout: `app/layout.js`
- Blog pages and components: `app/blog/*`, `app/components/*`

## Files of interest
- `package.json` — npm scripts and dependencies
- `next.config.mjs` — Next.js config