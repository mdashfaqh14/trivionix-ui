# Trivionix UI — v0.1 (12 animated components)

Open `index.html` to see the live gallery. Every component has two versions:

| You use | Take this file | Needs |
|---|---|---|
| Any website (plain HTML, WordPress, Webflow embed, PHP…) | `registry/<type>/<slug>/index.html`, or **Copy HTML** in the gallery | Nothing. Paste it where the block should appear. |
| React / Next.js + Tailwind | `registry/<type>/<slug>/component.tsx`, or **Copy React** in the gallery | React 18/19, Tailwind 3 or 4. No other packages. |

## Use in any website (HTML)
1. Paste `trivionix-tokens.css` once into your site's CSS (it holds the colours, fonts and easing).
2. From each component's `index.html`, copy everything inside `<main class="tx-stage">…</main>` (the `<style>`, the markup and the `<script>`) into your page.

**Copy HTML** in the gallery gives you steps 1 and 2 as a single snippet.

## Use in Next.js
```bash
mkdir -p components/trivionix
cp registry/components/hold-to-confirm/component.tsx components/trivionix/hold-to-confirm.tsx
```
```tsx
import { HoldToConfirm } from "@/components/trivionix/hold-to-confirm";
<HoldToConfirm onConfirm={() => deleteProject()} />
```
Dark mode uses Tailwind's `dark:` variant.

## Theme and motion switches
- `<html data-theme="dark">` or `"light"` forces the theme. Without it, the visitor's system setting is used.
- `<html data-motion="off">` turns off every animation. This is the "Turn off motion effects" toggle. `prefers-reduced-motion` is always honoured.
- To change the accent, edit `--accent` in the tokens file. In React files, find and replace `#D92D20`.

## Wire into the Trivionix site
```bash
cp -r registry public scripts <your-trivionix-repo>/
# package.json → "scripts": { "build:registry": "node scripts/build-registry.mjs" }
TRIVIONIX_URL=https://<your-domain> npm run build:registry
```
This writes `public/r/<slug>.json` (shadcn registry items) and `public/r/registry.json` (the index). Anyone can then run:
```bash
npx shadcn@latest add https://<your-domain>/r/hold-to-confirm.json
```
Add a thumbnail for each card at `/public/media/<slug>/thumb.webp`.

## Components
hold-to-confirm · magnetic-button · tilt-card · card-fan · split-flap · animated-tabs · command-palette · pricing-toggle · logo-marquee · spotlight-bento · text-reveal · number-ticker

Each folder has the 5 files: `component.tsx`, `index.html`, `meta.json`, `prompt.md`, `registry.json`.
In `meta.json`, `qualityCheck` holds the results of 8 automated checks:
- no horizontal overflow at 360px and 1440px (including while hovered)
- dark mode renders
- no runtime errors
- reduced motion handled
- visible focus ring
- keyboard reachable
- strict TypeScript typecheck

These checks are not a manual design audit.
