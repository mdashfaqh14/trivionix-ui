# Codex prompts — Trivionix UI (target: ~300 components, 10 themes, 8 backgrounds, 11 textures)

How to use this file:
1. Put `AGENTS.md` in the repo root. Codex reads it automatically on every task.
2. Run the prompts **in order, one Codex task each**. Don't merge phases: small tasks keep Codex accurate.
3. After every task, run the **Review prompt** (section 6) in a fresh session before merging.
4. Batches are 8–10 components. More than that per task and quality drops.

---

## Phase 0 — Foundation (one task)

```
Read AGENTS.md fully. Build the foundation of Trivionix UI. Do not build any visible components yet.

1. Scaffold: Next.js App Router + React 19 + TS strict + Tailwind v4 + pnpm + Playwright + @axe-core/playwright + eslint.
   Set the dark variant to: @custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));

2. registry/lib/tx-tokens.css:
   - every --tx-* token from AGENTS.md §3
   - the 10 presets × light/dark, scoped as [data-tx-theme="<name>"] and [data-tx-theme="<name>"][data-theme="dark"], with `trivionix` as :root default
   - expose the tokens to Tailwind with @theme inline (bg-canvas, bg-surface, bg-surface-2, text-ink, text-muted, border-line, bg-accent, text-accent-ink, bg-accent-2, rounded-tx, font-display, font-mono)
   - the 8 backgrounds as [data-tx-bg] rules, built only from tokens via color-mix()
   - the 11 textures as [data-tx-texture]::before layers using inline SVG data URIs / repeating gradients, opacity from --tx-texture-opacity
   - html[data-motion="off"] and prefers-reduced-motion kill switches

3. registry/lib/use-reduced-motion.ts and registry/lib/tx-theme-provider.tsx
   - <TxTheme theme background texture textureOpacity accent accent2 radius motion as className style children>
   - it writes data-attributes and inline CSS vars on one wrapper element; no context needed for styling

4. scripts:
   - check-hex.ts: fail on colour literals or Tailwind palette classes in registry/**/component.tsx and index.html
   - check-contrast.ts: compute WCAG contrast for every preset × mode with the thresholds in AGENTS.md; print a table; exit 1 on failure
   - build-registry-index.ts: walk registry/, write root registry.json; each item lists its files and registryDependencies on lib items by URL
   - build-meta.ts: merge Playwright JSON results into each meta.json qualityCheck {score, passed, review, checks{}}
   - build-search-index.ts: write public/search.json (slug, title, category, tags, summary)

5. Preview routes:
   - /preview/react/[slug]?theme=&mode=&bg=&texture=&count=2 renders demo.tsx (count=2 renders two instances)
   - /preview/html/[slug]?… serves index.html inside the same theme wrapper

6. tests/harness.ts: one shared function `runComponentSuite(slug, spec)` that loops React+HTML × 360/768/1440 × light/dark × trivionix/obsidian/aurora and asserts:
   - no overflow (also after spec.interact())
   - axe has no serious/critical violations
   - no console errors
   - reduced motion leaves document.getAnimations() empty
   - two instances both work
   - spec.keyboard() passes
   - a visual snapshot

7. A /tokens page that renders every preset × mode × background × texture as swatches. This page is the visual check for the token system.

8. `pnpm check` runs every gate in the order from AGENTS.md §5.

Stop when `pnpm check` is green (with zero components it must still pass). Report the contrast table.
```

---

## Phase 1 — Migrate the existing 12 (one task)

Attach `trivionix-ui.zip` (batch 1) to this task.

```
Read AGENTS.md. The attached zip holds 12 v0.1 components (registry/<type>/<slug>/). Migrate all 12 into the new structure.

Fix these known problems while migrating:
- Hardcoded colours (#D92D20, zinc-*, #141518, #26272B, rgba literals) → token utilities. Accent glows → var(--tx-glow).
- The duplicated useReducedMotion in each file → import from @/registry/lib/use-reduced-motion and declare it in registryDependencies.
- Hardcoded ids in index.html (tx-tabs-t1, tx-cmdk-list, tx-price-switch, tx-bento-title, tx-reveal-title, tx-hold-hint) → generated per instance.
- index.html currently inlines its own copy of the tokens → keep it standalone, but inline the generated tx-tokens.css at build time from ONE source file (scripts/build-html.ts), never by hand.
- Card fan clips at 360px when spread → recompute the spread from the container width (ResizeObserver), not a media query.
- Category folders: components/, cta/, sections/, pricing/, hero/, ui-screens/ → regroup into the category list in Phase 3.
- Add demo.tsx and tests/components/<slug>.spec.ts for each, using runComponentSuite.

Keep each component's behaviour and look exactly as it is in the trivionix preset. Other presets must now work automatically. One commit per component. Stop when `pnpm check` is green.
```

---

## Phase 2 — Customizer + gallery (one task)

```
Read AGENTS.md. Build the public site around the registry.

1. Gallery (/):
   - search over public/search.json
   - filter chips by category and tag
   - grid of cards; each card previews the component in a lazy-loaded iframe (/preview/react/<slug>), loaded only when near the viewport
   - virtualise past 60 cards
   - no component source is inlined into the page

2. Component page (/c/[slug]):
   - large live preview
   - tabs: Preview | React | HTML | Prompt
   - copy buttons fetch the source from /r/<slug>.json and the HTML file on demand
   - install command: npx shadcn@latest add <site>/r/<slug>.json
   - "Why it works" and "Safe to edit" read from meta.json
   - a props table generated from the component's TypeScript props (use react-docgen-typescript at build time)

3. Customizer (/customize, and a slide-over panel on /c/[slug]):
   - Controls:
     - preset (10)
     - mode (light/dark/system)
     - accent colour picker
     - accent-2 colour picker
     - background (8)
     - texture (11) + opacity slider
     - radius slider 0–28px
     - font pair (4 curated pairs)
     - motion on/off
   - Live contrast badge: the same maths as check-contrast.ts, run client-side. If the user's accent fails 4.5:1 with accent-ink, auto-pick black or white accent-ink and show a warning.
   - State lives in the URL hash (#theme=ocean&accent=0EA5E9…), so a custom theme is a shareable link.
   - Outputs:
     - (a) a CSS snippet of --tx-* overrides
     - (b) theme JSON
     - (c) a shadcn theme registry item with cssVars, served at /r/theme-<hash>.json (check the current registry-item schema for the theme type and cssVars shape before writing it)
     - (d) "Copy component with this theme": component source + the override snippet
   - The whole page wraps previews in <TxTheme>, so every component on the page reacts instantly.

4. Header toggles: theme, motion. Respect saved choice in localStorage with try/catch.

Add Playwright tests for the customizer: changing each control updates a preview's computed style; the hash round-trips; copied CSS applied to a blank page reproduces the preview colours. Stop when `pnpm check` is green.
```

---

## Phase 3+ — Batch prompt (reuse for every batch)

Copy, fill in the three blanks, and run. Do one batch per task.

```
Read AGENTS.md. Build batch <N>: category "<CATEGORY>", these components:
<PASTE 8–10 LINES FROM THE CATALOG BELOW>

For each component:
- registry/<category>/<slug>/: component.tsx, index.html, prompt.md, demo.tsx, and a meta.json stub (summary, whyItWorks ×3, safeToEdit). qualityCheck is filled by CI.
- tests/components/<slug>.spec.ts using runComponentSuite with a real interact() and keyboard() for that component.
- It must look intentional in ALL 10 presets and with every background/texture behind it. Check the /tokens and /c/<slug> pages in light and dark for trivionix, editorial, aurora and 8bit, and fix anything that breaks.
- Expose the customisation props that make sense for it (intensity, speed, tone, count, direction…). Every prop has a default and a JSDoc line.

Before writing code, list for each component: the one idea, its interactive states, its keyboard path, and what reduced motion shows. Then build them one at a time, committing each when its own spec passes. Finish with `pnpm check` green and the report from AGENTS.md §7.
```

---

## Catalog (~300). Run each line group as one or more batches.

**backgrounds (40)**
aurora-gradient, mesh-gradient-blob, animated-conic-ring, spotlight-follow, beams-sweep, grid-fade, dot-matrix-pulse, noise-grain-overlay, halftone-wash, dither-gradient, starfield-parallax (canvas), flow-field-lines (canvas), wave-lines-svg, topographic-contours, radial-burst, light-rays, retro-sun-grid, paper-fibers, scanline-crt, checker-warp, gradient-noise-hero, ripple-on-click, liquid-blob-morph, meteor-shower, bokeh-orbs, plasma (WebGL, optional three), pixel-rain, ascii-field, isometric-grid, hex-mesh, diagonal-stripes-scroll, glow-border-frame, vignette-focus, color-cycle-duotone, marble-swirl, gradient-tiles, shimmer-sheen, constellation-links, sand-dunes-svg, glitch-band

**text effects (30)**
split-flap ✔, text-reveal ✔, typewriter-cursor, scramble-decode, gradient-sweep-text, word-rotator, letter-wave, kinetic-marquee-headline, highlight-marker-draw, underline-draw-hover, blur-in-words, count-morph-number, variable-weight-hover, outline-to-fill, masked-image-text, text-along-path, char-stagger-hover, split-lines-scroll, glitch-text, shiny-text, ticker-tape, lens-magnify-text, sticky-scroll-words, number-ticker ✔ (stats), countdown-flip, quote-reveal, emoji-free-badge-text, slot-machine-word, circular-text-badge, pixel-text-8bit

**buttons & micro-interactions (30)**
hold-to-confirm ✔, magnetic-button ✔, ripple-button, shimmer-border-button, morph-loading-button, success-check-button, copy-to-clipboard-button, like-burst-button, toggle-switch-spring, segmented-control-slide, stepper-plus-minus, star-rating-hover, slide-to-unlock, swipe-to-delete-row, expandable-fab, icon-morph-toggle, gradient-outline-button, pressable-3d-button, split-button-menu, share-fan-button, upload-progress-button, theme-toggle-sunmoon, bookmark-fill, follow-button-state, vote-arrows, cart-add-fly, notification-bell-shake, checkbox-draw, radio-ripple, kbd-shortcut-hint

**cards (30)**
tilt-card ✔, card-fan ✔, flip-card, spotlight-card, glare-holo-card, expandable-card, stacked-swipe-cards, product-card-hover-zoom, profile-card-reveal, stat-card-sparkline, pricing-tier-card, testimonial-card-quote, image-compare-slider, hover-lift-grid, border-beam-card, parallax-layers-card, receipt-card-tear, ticket-card-perforated, credit-card-3d (fictional), music-player-card, weather-card-animated, event-card-countdown, code-snippet-card, timeline-card, polaroid-stack, magazine-cover-card, project-case-card, achievement-badge-card, kanban-card-drag, notification-card-stack

**heroes (25)**
editorial-split-hero, video-mask-hero, gradient-mesh-hero, 3d-object-hero (three, optional), typographic-giant-hero, scroll-zoom-hero, product-screenshot-tilt-hero, terminal-typing-hero, bento-hero, marquee-headline-hero, spotlight-reveal-hero, split-image-hero, centered-cta-hero, ai-prompt-input-hero, globe-dots-hero (canvas), word-rotator-hero, parallax-layers-hero, waitlist-hero, app-showcase-phone-hero, stats-strip-hero, portfolio-name-hero, magazine-cover-hero, dark-console-hero, pixel-8bit-hero, aurora-hero

**navigation (15)**
animated-tabs ✔, command-palette ✔, sliding-pill-navbar, morphing-mobile-menu, mega-menu-reveal, dock-magnify, breadcrumb-collapse, sidebar-collapse-rail, scroll-progress-bar, sticky-shrink-header, table-of-contents-spy, pagination-dots, floating-island-nav, radial-menu, step-progress-indicator

**sections (40)**
logo-marquee ✔, spotlight-bento ✔, feature-scroll-sticky, how-it-works-steps, testimonial-wall-marquee, faq-accordion-smooth, comparison-table, changelog-timeline, team-grid-hover, integrations-orbit, metrics-band, cta-banner-gradient, newsletter-signup, contact-form-section, gallery-masonry, before-after-section, roadmap-board, case-study-scroll, quote-hero-section, press-logos-grid, awards-strip, use-cases-tabs, security-badges, download-apps-section, map-locations-dots, process-diagram-svg, horizontal-scroll-showcase, sticky-image-swap, video-testimonial-grid, stats-chart-section, pricing-comparison-matrix, community-avatars-stack, blog-cards-section, event-schedule, open-source-stars-section, dev-api-code-tabs, template-showcase-grid, 404-section, coming-soon-section, cookie-banner-minimal

**pricing (15)**
pricing-toggle ✔, pricing-ruler-slider, usage-calculator, three-tier-highlight, credits-pack-picker, seats-stepper-pricing, plan-compare-drawer, annual-savings-meter, enterprise-contact-card, free-vs-pro-toggle, regional-currency-switch, pricing-faq-combo, checkout-summary-card, coupon-apply-field, pay-what-you-want

**forms & inputs (20)**
floating-label-input, otp-code-input, password-strength-meter, tag-input-chips, combobox-search, date-range-picker-lite, file-dropzone, range-dual-slider, color-swatch-picker, toggle-group, multi-step-form, inline-edit-field, search-with-suggestions, rich-select-cards, address-autocomplete-mock, character-count-textarea, validation-shake-field, emoji-free-reaction-picker, phone-input-country, form-success-morph

**feedback & overlays (20)**
toast-stack, modal-spring, drawer-slide, popover-arrow, tooltip-follow, confirm-dialog-destructive, skeleton-shimmer, progress-ring, spinner-orbit, dots-loader, bar-loader, page-transition-curtain, empty-state-illustrated-svg, error-state-retry, offline-banner, inline-alert, undo-snackbar, onboarding-tour-spotlight, progress-stepper-toast, confetti-burst (reduced-motion safe)

**charts & telemetry (15)**
dithered-bar-chart, mono-line-chart, sparkline-row, donut-progress, heatmap-calendar, gauge-meter, uptime-bars, realtime-ticker-chart, funnel-steps, radar-chart-svg, stacked-area-svg, leaderboard-animated, kpi-delta-badges, latency-histogram, map-pulse-dots

**AI & SaaS screens (15)**
ai-chat-shell, streaming-message, prompt-input-with-tools, model-picker, thinking-indicator, citation-chips, agent-steps-timeline, file-attach-chat, voice-wave-button, code-diff-viewer, settings-panel, billing-usage-panel, api-keys-table, team-invite-modal, notifications-inbox

**footers (10)**
dome-glow-footer, giant-wordmark-footer, minimal-links-footer, newsletter-footer, sitemap-columns-footer, status-dot-footer, marquee-footer, gradient-horizon-footer, 8bit-footer, back-to-top-rocket

---

## 6. Review prompt (run in a fresh session after every Codex task: Claude, or a second Codex)

```
You are a senior design engineer reviewing a pull request for Trivionix UI. Read AGENTS.md, then the diff.
Do not trust the PR description or any score in meta.json. Verify by reading code and running `pnpm check` and the previews yourself.

Check, per component, and cite file:line for every finding:
1. Token rule: any colour literal, palette class or inline rgba? Does it actually look right in editorial (light, warm), aurora (gradient) and 8bit (pixel)?
2. Motion: anything besides transform/opacity animated? Durations outside the tokens? Does reduced motion truly stop everything (autoplay, rAF loops, IntersectionObserver-triggered tweens)? Any rAF loop left running offscreen?
3. A11y: missing names, wrong ARIA states, keyboard parity gaps, focus lost after close, focus traps without escape, live regions missing for async changes.
4. Two instances: duplicated ids, global listeners added twice, document-level shortcuts colliding.
5. Parity: does index.html behave identically to component.tsx?
6. Layout: overflow at 360px in an expanded/hovered state, text on gradients under 4.5:1, CLS on load.
7. API: are the props useful, typed and documented? Are there defaults? Is anything hardcoded that a user would obviously want to change?
8. Tests: do the specs assert real behaviour, or do they just render? Were any tests, snapshots or thresholds weakened?
9. Craft: is it distinctive, or generic AI slop (see AGENTS.md §6)? Would a professional designer keep it?

Output: a table of findings, most severe first (blocker / should-fix / nit), then a verdict: merge, fix-then-merge, or rewrite.
Then write the exact fix prompt to give Codex for the blockers and should-fixes.
```

## 7. Fix prompt template

```
Read AGENTS.md. Apply these review findings to batch <N>. Do not change anything else:
<PASTE FINDINGS TABLE>
For each finding: fix it, add or strengthen a test that would have caught it, and re-run that component's spec. Finish with `pnpm check` green and a list mapping each finding to its fix commit.
```
