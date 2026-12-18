# TravelGo — Travel & Trip Planner

A Next.js App Router + TypeScript project based on the supplied `myapp2-after-main` teacher project.

## Run
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Build
```bash
npm run build
```

## Project structure
- `app/` — Home, destinations, dynamic destination details, favorites, about, contact, loading and 404 pages.
- `components/` — reusable navigation, footer, cards, rating, forms and UI components.
- `lib/destinations.ts` — local destination data (12 entries).
- `*.module.css` — component-scoped CSS Modules.
- `app/globals.css` — Tailwind CSS v4 import, global styles, theme tokens and color variables.

## Teacher-project scope
The project reuses concepts visible in the supplied teacher project: App Router, TypeScript, Server/Client Components, `useState`, `usePathname`, `searchParams` with GET forms, dynamic `[id]` routing, nested layout conventions, Tailwind CSS v4, CSS Modules, `next/font`, loading UI and `not-found.tsx`.

No database, backend, authentication, external UI library, `next/image`, Redux, Context API or extra state-management package is added. Favorites are intentionally a visual `useState` demo and are not persisted between pages or browser sessions. Booking, review and contact forms are front-end demonstrations only.
