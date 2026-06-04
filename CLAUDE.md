# Silva App Starter — project guide for AI assistants

AI-native Next.js starter, pre-loaded with the studio-ui design system. Read this before making changes.

## Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS v3, themed entirely through CSS variables
- studio-ui components (Radix primitives + Framer Motion) bundled in `src/components`
- Effects pack in `src/app/effects.css` (use `.fx-*` classes)

## Conventions
- **Never use em dashes** in any copy or output. Use periods, commas, colons, or parentheses.
- Voice: confident, casual, direct. Client-facing copy is warm and human.
- Portuguese is **Brazilian (PT-BR)**, never European. Use "você", gerunds, "site", "do zero".
- Theme via tokens only: `bg-primary text-bg`, `bg-accent`, `bg-surface`, `text-ink`, `text-muted`, `border-line`, `rounded-theme`, `font-heading`. To re-skin the whole app, edit the variables in `src/app/globals.css` (light) and the `.dark` block.

## Structure
```
src/
  app/            # routes, layout, globals.css (+ effects.css)
  components/      # studio-ui blocks (hero, pricing, footer, ...)
  components/ui/   # primitives (button, card, accordion, dialog, tabs, ...)
  lib/utils.ts     # cn() helper
```

## Adding components from the lab
This project consumes the **studio-ui** registry (the single source of truth):
```bash
node scripts/pull-from-lab.mjs <name>     # e.g. before-after marquee bento
```
It downloads the component + its dependencies, rewrites imports to this project's aliases, and installs npm deps. Browse names at https://studio-ui-kappa.vercel.app

## Build / run
`npm install` then `npm run dev` (http://localhost:3000). `npm run build` to verify.
