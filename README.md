# Silva App Starter

An AI-native Next.js starter, pre-loaded with the [studio-ui](https://studio-ui-kappa.vercel.app) design system, an effects pack, dark mode tokens, and AI config (CLAUDE.md, Cursor rules, MCP). Spin up a new app that already looks good.

## Use it
**GitHub:** click **"Use this template"** → new repo.
**Or clone with no history:**
```bash
npx degit I-N-SILVA/silva-app-starter my-app
cd my-app && npm install && npm run dev
```

## What's inside
- **Next.js 14 + TypeScript + Tailwind v3**, themed entirely via CSS variables.
- **27 components** in `src/components` (heroes, pricing, bento, stats, testimonials, FAQ, footer) + primitives in `src/components/ui` (button, card, accordion, dialog, tabs, tooltip, dropdown, switch). Built on Radix + Framer Motion.
- **Effects pack** (`src/app/effects.css`): drop-in animations via `.fx-*` (kenburns, gradient, shine, glitch, tilt, shimmer, marquee, and more).
- **Dark mode** ready (add `.dark` to `<html>`).
- **AI-native**: `CLAUDE.md`, `.cursor/rules`, `.mcp.json` so Claude/Cursor understand the project instantly.

## Re-skin in one file
Edit the CSS variables in `src/app/globals.css` (`--color-primary`, `--color-accent`, `--font-heading`, `--radius`, ...) and the `.dark` block. The whole app re-themes.

## Add more components from the lab
```bash
node scripts/pull-from-lab.mjs before-after pricing-toggle stat-flow
```
Pulls from the studio-ui registry, rewrites imports, installs deps. Browse: https://studio-ui-kappa.vercel.app

## Conventions
No em dashes. Brazilian Portuguese (not European). Theme via tokens only. See `CLAUDE.md`.
