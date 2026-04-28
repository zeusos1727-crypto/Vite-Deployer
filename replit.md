# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Hosts the **Galletas Harvey** marketing site — a presentation-first single-page React app for an artisanal cookie brand (Spanish copy, ordering form with WhatsApp fallback).

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM (not used by Galletas Harvey)
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite, TailwindCSS v4, framer-motion, react-hook-form + zod, embla-carousel, sonner, lucide-react

## Artifacts

- `artifacts/galletas-harvey` — Galletas Harvey landing site (react-vite, served at `/`).
- `artifacts/api-server` — Shared Express API (served at `/api`). Currently only exposes `/healthz`.
- `artifacts/mockup-sandbox` — Canvas mockup sandbox.

## Galletas Harvey site notes

- **Single-page** site assembled from sections in `artifacts/galletas-harvey/src/components/sections/` (Navbar, Hero, About, Menu, Featured, Gallery, OrderForm, Testimonials, Contact, Footer).
- **Order context** in `src/lib/order-context.tsx` — "Agregar al pedido" buttons in Menu pre-fill the OrderForm.
- **Order submit** is client-only (no backend) — it shows a success toast and resets. The "Pedir por WhatsApp" button opens `wa.me/<placeholder-number>` with the form data — replace the placeholder phone in `src/components/sections/OrderForm.tsx` and `src/pages/Home.tsx` with the real one.
- **Brand palette**: `#1C1C1C` (charcoal), `#D4AF37` (gold), `#FFFEF7` (cream), `#5A3A2E` (chocolate). Defined in `src/index.css`.
- **Fonts**: Playfair Display (serif headings), Inter (sans body).

## Deployment

- A `vercel.json` lives at the repo root and configures Vercel for SPA hosting (`framework: vite`, `outputDirectory: dist/public`, rewrites every path to `/index.html`).

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/galletas-harvey run dev` — run the site locally
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
