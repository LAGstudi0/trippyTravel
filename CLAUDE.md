# TrippySearch
Frontend-only travel discovery site (homepage first). Visual/UX benchmark: worldee.com/us. Match its quality, never its brand, copy, or assets.

## Stack
Next.js 16 (App Router, cacheComponents) · TypeScript (strict) · Tailwind CSS v4 · lucide-react · pnpm. No backend; mock data in `src/data`.
Do not add dependencies without asking. No carousel/animation/UI libraries.
Next 16 differs from older releases: check `node_modules/next/dist/docs` before using unfamiliar APIs.

## Commands
pnpm dev | pnpm build | pnpm lint

## Structure
- `src/components/ui` primitives, `layout` chrome, `home` homepage sections.
- `src/data` typed mock data; `src/types` shared types; `src/lib` helpers and hooks.

## Conventions
- Server Components by default; `"use client"` only on interactive leaves.
- Follow `.agents/skills/vercel-react-best-practices` rules.
- Design tokens live in `globals.css` `@theme`; never hard-code hex values in components.
- Font: Inter via next/font. Type scale: H1 56/32 (desktop/mobile), H2 40-48, card title 22/800.
- Images: `next/image`, Unsplash (licensed) via remotePatterns; credit in `src/data/photos.ts`.
- All copy original. No Worldee logos, text, illustrations, or images.
- Accessible: semantic landmarks, visible focus, alt text, `prefers-reduced-motion` respected.

## Visual QA
Use Playwright MCP at 1440x900 and 390x844, comparing against worldee.com/us. Max two refinement iterations per task. Artefacts go to `.playwright-mcp/` (gitignored).
