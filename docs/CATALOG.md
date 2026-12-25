# Trivionix UI — Master Catalog for Codex (v2)

Built from an analysis of 22 reference sites (Dec 2026). This file **replaces the Catalog section** of CODEX_PROMPTS.md.
Feed it to Codex in batches of 8–10 lines using the batch prompt.

Line format: `slug` — what it does · **P0/P1/P2** priority · **S/M/L** size · *(inspired by: …)*
- P0 = build first: core of a credible library, and needed by the templates.
- P1 = differentiators.
- P2 = showcase/wow pieces.
- S ≈ <150 lines. M ≈ 150–400 lines. L = canvas/WebGL or multi-part.

> **Originality rule (add to every batch prompt):** reference sites are for *coverage and quality bar only*. Never copy their code, names, copy or exact visuals. Don't recreate effects "as seen on" a named brand. No real logos, trademarked devices (use generic "phone / laptop / browser" frames) or real people. Every component must have its own idea.

---

## 0. What the references taught us

| Source | What it really is | What to take | What to avoid |
|---|---|---|---|
| shadcn/ui | ~65 accessible primitives, CSS-variable theming, CLI registry | The primitive coverage list; the registry/CLI distribution model | Plain look, nothing to differentiate |
| MUI | Broad enterprise set (Transfer List, Speed Dial, Stepper, Masonry, Timeline) | The long-tail app components shadcn lacks | Heavy runtime, Material look |
| Park UI | Ark UI + Panda; multi-framework; accent/gray/radius theming | Theme knobs: accent × gray family × radius | — |
| Aceternity | ~100 effect components: backgrounds, cards, scroll, text, 3D | Breadth of effects and scroll/parallax categories | "As seen on Linear/Apple" clones, heavy blur |
| Magic UI | Text animations (18+), SVG backgrounds, device mocks, dock, globe | Text-effect depth, pattern backgrounds | Rainbow/neon defaults |
| Cult UI | AI inputs, generative UI, illustrations, mockups, texture/metal buttons, shadcn tokens | The **AI** and **generative-UI** categories, texture/material buttons, illustration components | — |
| Componentry | 54 playful pieces (eye tracking, magnet lines, text repel, lens clock), playgrounds | **Playground controls** per component, toy-like interactions | — |
| SmoothUI | Components + motion primitives + blocks + templates; anti-slop quality gate; public API | The **4-tier structure** (primitives → components → blocks → templates), a quality gate, a search API | — |
| Animatix | 36 tuned animations, **inspector sliders baked into copied code**, React **or** HTML, MCP | The inspector → copy flow, HTML output (we already do this) | — |
| Prestige UI | 139 components + 190 blocks: heroes, dashboards, data tables, auth, AI blocks; previews at 390/768/1280 | **Blocks and dashboards** depth, AI blocks, responsive preview toggle | Paywall-heavy |
| Planes | 250+ animated pieces, shaders, voxel scenes, seasonal packs, agent skills | **Shader backgrounds**, seasonal packs, agent skills | — |
| 21st.dev | Community marketplace: heroes, shaders, AI chats, "copy prompt" | **Copy prompt** button, shader builder, themes that re-skin everything | Inconsistent styles |
| Spell, EasyUI | Refined small sets (light rays, perspective book, exploding input, liquid toggle, gooey menu) | Small, delightful micro-components | — |
| 8bitcn | shadcn re-skinned as 8-bit, plus game blocks (HP bars, quest log, game over) | A **skin system**: same components, a different material | — |
| Snapicon, Moji | Animated icon sets (1,200–1,600 icons), hover/click/loop/spring triggers, MCP | An **animated icon set** as its own product line | — |
| Craftwork, Vibrant, Negativ | Marketplace, inspiration gallery, template studio | Section taxonomy (hero, bento, logo cloud, changelog, careers, docs, 404); templates as the end product | — |
| Ozzy (interior.dev) | Portfolio of "the half-second after a click" micro-interactions | A **delight** category: receipts, vinyl, toasts, upload, cursor | — |
| amicro.dev | Couldn't be fetched (site error) | — | — |

**Where Trivionix wins (none of the references has all five):**
1. One token spine with **10 presets × 8 backgrounds × 11 textures**, plus a customizer.
2. **Every component in React and zero-framework HTML.**
3. **An inspector** whose slider values are baked into the copied code.
4. **Skins**: default, 8-bit, editorial, brutalist and glass-lite on the same components.
5. Free, MCP-native, with an enforced quality gate (contrast, a11y, reduced motion, 360px).

---

## 1. Primitives — accessible, themed, lightly animated (70) — P0
*(coverage of shadcn + MUI + Park; the boring backbone every template needs)*

✔ marks an implemented registry slug. The animated `command-palette` is listed in §7.

Each gets subtle motion only (180–280ms). Build on native elements or a small headless layer; no Radix lock-in unless already in the repo.

**Inputs (20)**
- `button` ✔ — 5 variants (accent, outline, ghost, soft, link) × 3 sizes, loading state · S
- `button-group` ✔ — joined buttons, split variant · S
- `icon-button` ✔ — square, tooltip required · S
- `input` ✔ — with prefix/suffix slots, clear button · S
- `input-group` ✔ — addons, kbd hint · S
- `textarea-autosize` ✔ — grows with content, char counter · S
- `select-native` ✔ — styled native select · S
- `select` ✔ — custom listbox, typeahead · M
- `combobox` ✔ — searchable, async, multi · M
- `checkbox` ✔ — checkmark draw-in, indeterminate · S
- `radio-group` ✔ — card and plain variants · S
- `switch` ✔ — spring thumb · S
- `slider` ✔ — single and range, tick marks, tabular value · M
- `toggle` / `toggle-group` ✔ — sliding active pill · S
- `input-otp` ✔ — auto-advance, paste-split · S
- `rating` ✔ — stars or custom glyph, half values · S
- `date-picker` ✔ — calendar popover, range · L
- `calendar` ✔ — month grid, keyboard nav · M
- `transfer-list` ✔ — two lists with move buttons · M
- `file-input` ✔ — drop zone, previews, progress · M

**Data display (15)**
- `avatar` ✔ (+ group stack) · S
- `badge` ✔ / `chip` (removable) · S
- `kbd` ✔ · S
- `tooltip` ✔ · S
- `hover-card` ✔ · S
- `table` ✔ — sticky header, zebra, density toggle · M
- `data-table` ✔ — sort, filter, paginate, column toggle, row select · L
- `list` ✔ / `item` — with leading/trailing slots · S
- `separator` ✔ · S
- `typography` ✔ set (prose styles) · S
- `code-block` ✔ — copy, line highlight, filename tab · M
- `timeline` ✔ — vertical, alternating · S
- `tree-view` ✔ — file tree, keyboard · M
- `empty` ✔ — empty state with action · S
- `stat` ✔ — value, delta, sparkline slot · S

**Feedback (12)**
- `alert` ✔ · S
- `alert-dialog` ✔ · S
- `toast` ✔ / `snackbar` — stacked, swipe to dismiss, undo · M
- `progress` ✔ (linear, circular, steps) · S
- `skeleton` ✔ · S
- `spinner` ✔ (3 styles) · S
- `banner-sticky` ✔ · S
- `backdrop` ✔ · S
- `inline-validation` ✔ · S
- `status-dot` ✔ · S
- `meter` ✔ · S
- `loading-overlay` ✔ · S

**Navigation (13)**
- `tabs` ✔ (underline, pill, segmented) · M
- `breadcrumb` ✔ (collapsing) · S
- `pagination` ✔ · S
- `navigation-menu` ✔ (mega dropdown) · M
- `menubar` ✔ · M
- `dropdown-menu` ✔ · M
- `context-menu` ✔ · M
- `command` (palette core) · M
- `sidebar` ✔ — collapsible rail, inset, mobile sheet · L
- `stepper` ✔ (horizontal/vertical) · S
- `bottom-navigation` ✔ · S
- `speed-dial` ✔ · S
- `link` ✔ styles · S

**Overlays & layout (10)**
- `dialog` ✔ · S
- `drawer` ✔ / `sheet` (4 sides, snap points) · M
- `popover` ✔ · S
- `accordion` ✔ / `collapsible` · S
- `card` ✔ · S
- `resizable` ✔ panels · M
- `scroll-area` ✔ · S
- `aspect-ratio` ✔ · S
- `carousel` ✔ (scroll-snap, arrows, dots) · M
- `masonry` ✔ · S

---

## 2. Backgrounds & shaders (45)

**CSS/SVG — P0 (20)**
- `grid-pattern`, `dot-pattern`, `hex-pattern`, `striped-pattern`, `cross-pattern` — each with a fade mask and token colour · S
- `noise-texture` / `grain-overlay` (SVG feTurbulence) · S
- `aurora-bg` — 3 drifting token-coloured blobs · S
- `mesh-gradient` — 5 blobs, slow loop · S
- `conic-ring-bg` · S
- `spotlight-follow` — radial glow tracks the pointer · S
- `beams-bg` — diagonal light beams · S
- `light-rays` — fanned rays from the top · S
- `retro-grid` — perspective floor grid · S
- `wave-lines` — layered SVG sine waves · S
- `topo-contours` — topographic lines · S
- `halftone-wash` · S
- `paper-fibers` · S
- `scanlines-crt` · S
- `vignette-focus` · S
- `diagonal-stripes-scroll` · S

**Canvas — P1 (15)**
- `particles-field` — reacts to pointer · M
- `starfield-warp` · M
- `flow-field` lines · M
- `meteors` · S
- `constellation-links` · M
- `flickering-grid` · M
- `interactive-grid` — cells light on hover · M
- `ripple-click` · S
- `pixel-rain` · M
- `ascii-field` — characters shimmer by brightness · M
- `dither-gradient` · M
- `bokeh-orbs` · S
- `confetti` (event-driven) · S
- `sparkles` · S
- `snow` (seasonal) · S

**WebGL shaders — P2 (10)** *(one shared tiny GL helper in registry/lib, no three.js unless noted)*
- `shader-plasma` · L
- `shader-liquid-metal` · L
- `shader-lens-blur` · L
- `shader-fluted-glass` · L
- `shader-dither` · L
- `shader-cloud` · L
- `shader-vortex` · L
- `shader-raindrops` · L
- `shader-heatmap` · L
- `shader-builder` — a UI to tune a shader's colours/speed and copy the code (*21st*) · L

---

## 3. Text effects (35) — P0/P1

**P0**
- `text-animate` (blur / fade / slide by char/word/line)
- `typewriter`
- `word-rotate`
- `number-ticker` ✔
- `rolling-number` (odometer)
- `split-flap` ✔
- `text-reveal-scroll` ✔
- `gradient-text` (token gradient, optional sweep)
- `shiny-text`
- `highlighter-mark` (draws a marker behind words)
- `underline-draw`
- `scramble-decode`
- `flip-words`
- `countdown-flip`

**P1**
- `hyper-text` (glyph cycle on hover)
- `variable-weight-hover`
- `text-repel` (letters push from the cursor, *Componentry*)
- `letter-wave`
- `spinning-text-badge` (circular)
- `text-along-path`
- `kinetic-marquee-headline`
- `scroll-velocity-text`
- `masked-video-text`
- `outline-to-fill`
- `squiggle-underline`
- `encrypted-reveal`
- `pixel-heading`
- `line-shadow-text`
- `text-3d-flip`
- `morphing-text`
- `sparkles-text`
- `lightboard-text` (LED board)
- `comic-text`
- `sticky-scroll-words`
- `char-stagger-hover`

---

## 4. Buttons & micro-interactions (40)

**P0 (15)**
- `hold-to-confirm` ✔
- `magnetic-button` ✔
- `shimmer-button`
- `ripple-button`
- `border-beam-button`
- `stateful-button` (idle → loading → success/error)
- `copy-button`
- `pulsating-button`
- `gradient-outline-button`
- `pressable-3d-button`
- `theme-toggle-animated` (View Transitions clip-path)
- `like-burst`
- `checkbox-draw`
- `segmented-slide`
- `toggle-liquid` (*EasyUI*)

**P1 (15)**
- `metal-button`
- `texture-button`
- `neumorph-button`
- `noise-button`
- `cosmic-button`
- `pop-button` (*Spell*)
- `slide-to-unlock`
- `swipe-to-delete`
- `share-fan`
- `cart-fly-to`
- `bookmark-fill`
- `vote-arrows`
- `bell-shake`
- `upload-progress-button`
- `split-button-menu`

**P2: delight (10)** *(the "half-second after a click", ozzy/interior)*
- `receipt-print`
- `vinyl-spin-player`
- `thock-keycap` (keyboard key press)
- `tornado-delete`
- `flatpack-unfold`
- `puzzle-snap`
- `billiards-cursor`
- `stamp-approve`
- `envelope-send`
- `trash-crumple`

---

## 5. Cards (35)

**P0**
- `tilt-card` ✔
- `card-fan` ✔
- `spotlight-card`
- `glare-card`
- `flip-card`
- `expandable-card` (shared-layout morph to modal)
- `card-stack-swipe`
- `focus-cards` (others blur)
- `direction-aware-hover`
- `border-beam-card`
- `infinite-moving-cards`
- `stat-card-sparkline`
- `product-card`
- `profile-card`
- `testimonial-card`

**P1**
- `evervault-card` (scrambled reveal)
- `wobble-card`
- `draggable-card`
- `comet-card`
- `neon-gradient-card`
- `texture-card`
- `folded-card`
- `cutout-card`
- `holo-foil-card`
- `ticket-perforated`
- `receipt-card`
- `polaroid-stack`
- `music-player-card`
- `flight-status-card`
- `weather-card-animated`
- `membership-card-3d` (fictional brand)
- `event-countdown-card`
- `code-snippet-card`
- `kanban-card`
- `notification-stack`

---

## 6. Scroll, parallax & layout motion (15) — P1
- `sticky-scroll-reveal` (text left, media swaps right)
- `container-scroll-3d` (tilted screen flattens on scroll)
- `parallax-scroll-gallery`
- `hero-parallax-grid`
- `horizontal-scroll-section`
- `zoom-on-scroll-hero`
- `tracing-beam` (line follows reading progress)
- `scroll-progress-bar`
- `sticky-image-swap`
- `layer-explode` (isometric layers separate; *Animatix*)
- `laptop-open-scroll` (generic laptop)
- `stack-cards-on-scroll`
- `reveal-mask-scroll`
- `split-lines-scroll`
- `progressive-blur-edge`

---

## 7. Navigation & overlays, animated (20) — P0/P1
- `animated-tabs` ✔
- `command-palette` ✔
- `floating-navbar` (hides on scroll down)
- `resizable-navbar` (shrinks into an island)
- `pill-navigation`
- `dynamic-island` (morphing status pill)
- `magnify-dock`
- `gooey-menu`
- `radial-menu`
- `morph-mobile-menu`
- `mega-menu-reveal`
- `toc-scrollspy`
- `notch-nav`
- `animated-modal`
- `animated-tooltip` (avatar row)
- `link-preview-hover`
- `family-drawer` (multi-step drawer)
- `morph-surface` (button morphs into panel)
- `floating-panel`
- `origin-dropdown` (opens from its trigger)

---

## 8. Cursor, pointer & toys (12) — P1/P2
- `following-pointer`
- `smooth-cursor`
- `lens-magnifier`
- `pointer-highlight`
- `eye-tracking` (*Componentry*)
- `magnet-lines`
- `cool-mode` (particles from clicks)
- `image-ripple`
- `pixel-image-reveal`
- `glyph-matrix`
- `lens-clock`
- `heatmap-logo`

---

## 9. Media, mockups & 3D (20)
**P1**
- `browser-frame`
- `phone-frame`
- `laptop-frame`
- `tablet-frame`
- `watch-frame` — all generic, no brand marks
- `hover-video-player`
- `hero-video-dialog`
- `image-compare`
- `images-slider`
- `3d-carousel`
- `ring-gallery`
- `apple-style-cards-carousel` (renamed: `snap-cards-carousel`)
- `icon-cloud`
- `orbiting-circles`
- `avatar-circles`

**P2**
- `dotted-world-map`
- `globe-dots` (canvas)
- `3d-pin`
- `3d-marquee`
- `perspective-book` (*Spell*)
- `voxel-scene` (three, optional)

---

## 10. AI & generative UI (30) — P0/P1 *(biggest demand: Prestige, Cult, 21st)*

**P0**
- `chat-shell`
- `message-bubble` (user/assistant, streaming caret)
- `message-scroller`
- `prompt-input` (attachments, model picker, send/stop)
- `prompt-composer` (slash commands)
- `thinking-indicator`
- `reasoning-collapsible`
- `citation-chips`
- `tool-call-card`
- `code-diff-viewer`
- `model-picker`
- `voice-mode-orb` (reacts to a mock amplitude)
- `suggestion-chips`
- `file-attach-chips`
- `agent-steps-timeline`

**P1**
- `halo-search`
- `prompt-library`
- `ai-instructions-editor`
- `generation-loader` (image)
- `multi-step-loader`
- `agent-suggest-card-stack`
- `poll-widget`
- `feature-voting`
- `sortable-list`
- `terminal-animation`
- `ai-orb-face`
- `siri-orb` (renamed: `voice-orb`)
- `placeholders-vanish-input`
- `exploding-input`
- `ai-blob-warp`

---

## 11. Charts & telemetry (18) — P1 *(SVG first, no chart lib; tabular numbers; token colours)*
- `area-chart-interactive`
- `line-chart-mono`
- `bar-chart-dithered`
- `stacked-bar`
- `candlestick`
- `donut-progress`
- `radar-chart`
- `sparkline-row`
- `heatmap-calendar`
- `gauge`
- `uptime-bars`
- `latency-histogram`
- `funnel`
- `sankey-lite`
- `realtime-ticker-chart`
- `leaderboard-animated`
- `kpi-delta-row`
- `map-pulse-dots`

---

## 12. Blocks / sections (60) — P0 first 25

**Heroes (14)**
- `hero-editorial-split`
- `hero-centered-cta`
- `hero-mesh`
- `hero-product-tilt`
- `hero-terminal`
- `hero-ai-prompt`
- `hero-bento`
- `hero-marquee-headline`
- `hero-dither`
- `hero-liquid-metal`
- `hero-color-panels`
- `hero-video-mask`
- `hero-waitlist`
- `hero-8bit`

**Features (8)**
- `feature-bento`
- `feature-sticky`
- `feature-tabs`
- `feature-carousel`
- `feature-code`
- `feature-grid-icons`
- `how-it-works-steps`
- `integrations-orbit`

**Social proof (7)**
- `logo-marquee` ✔
- `logo-grid`
- `testimonial-wall`
- `tweet-grid` (fictional posts)
- `animated-testimonials`
- `press-strip`
- `stats-band`

**Conversion (8)**
- `pricing-toggle` ✔
- `pricing-three-tier`
- `pricing-ruler`
- `pricing-calculator`
- `comparison-matrix`
- `cta-banner`
- `newsletter`
- `waitlist`

**Content (11)**
- `faq-accordion`
- `faq-chat` (*Prestige*)
- `changelog`
- `blog-grid`
- `team-grid`
- `careers-list`
- `docs-layout`
- `contact-form`
- `timeline-roadmap`
- `case-study`
- `gallery-masonry`

**Auth (5)**
- `login-split`
- `login-minimal`
- `signup-steps`
- `magic-link`
- `portal-login` (animated)

**Footers (5)**
- `footer-dome-glow`
- `footer-giant-wordmark`
- `footer-columns`
- `footer-newsletter`
- `footer-minimal`

**Misc (2)**
- `404-page`
- `coming-soon`

---

## 13. App blocks / dashboards (20) — P1 *(Prestige, Negativ)*
- `dashboard-sales`
- `dashboard-analytics`
- `dashboard-users`
- `dashboard-ecommerce`
- `payments-table`
- `data-grid`
- `csv-import`
- `settings-page`
- `billing-usage`
- `api-keys`
- `team-invite`
- `notifications-inbox`
- `kanban-board`
- `calendar-week`
- `file-manager`
- `chat-app-layout`
- `onboarding-checklist`
- `profile-edit`
- `audit-log`
- `empty-workspace`

---

## 14. Templates (10) — P2 *(built only from catalog parts; proves the system)*
- `saas-landing`
- `ai-product-landing`
- `portfolio-designer`
- `agency`
- `startup-waitlist`
- `docs-site`
- `dashboard-app`
- `changelog-site`
- `event-conference`
- `retro-game-landing` (8-bit skin)

---

## 15. Animated icon set (product line 2) — P1
Start with 120 icons in 12 groups:
actions, arrows, interface, media, communication, files, security, commerce, analytics, AI, weather and time.

- 24px grid, 2px stroke, `currentColor`.
- Props: `size`, `strokeWidth`, `trigger: "hover" | "click" | "loop" | "inView"`, `animate: boolean`.
- One TSX file plus SVG per icon. Each icon's motion has meaning: a bell rings, a trash lid lifts, a lock clicks.
- Reduced motion shows a static icon.

*(Snapicon, Moji. Draw originals; don't trace theirs.)*

---

## 16. Skins (product line 3) — P1
A skin changes the **material**, not the component API. Implement each skin as a CSS layer keyed by `data-tx-skin`:
- `default`
- `8bit` — pixel borders, stepped shadows, pixel font, `image-rendering: pixelated`, square radius
- `editorial` — paper texture, serif display, hairline rules
- `brutalist` — thick borders, hard offset shadows, mono
- `glass-lite` — one frosted layer only, contrast-checked

**Game pack for the 8bit skin:**
- `hp-mana-bars`
- `quest-log`
- `inventory-grid`
- `game-over-dialog`
- `player-status-card`
- `main-menu`
- `dialogue-box`

**Seasonal pack (P2):**
- `snow-bg`
- `festive-countdown`
- `gift-box-reveal`
- `lights-string`

---

## Suggested batch order (≈ 40 Codex tasks)
| # | Batches | Contents |
|---|---|---|
| 1 | 1–7 | Primitives (§1), 10 per batch. Everything else depends on them. |
| 2 | 8–9 | P0 backgrounds (§2 CSS/SVG). |
| 3 | 10–11 | P0 text (§3). |
| 4 | 12–13 | P0 buttons (§4) + P0 cards (§5). |
| 5 | 14–15 | AI P0 (§10). |
| 6 | 16–18 | P0 blocks: heroes, features, pricing, auth, footers (§12). |
| 7 | 19 | Inspector/playground (prompt below). |
| 8 | 20–21 | Skins + the 8bit game pack (§16). |
| 9 | 22–30 | All P1 across §2–§13. |
| 10 | 31–34 | Dashboards (§13) + charts (§11). |
| 11 | 35–36 | Animated icons (§15). |
| 12 | 37–40 | P2 + templates (§14). |

---

## Extra prompt A — Inspector / playground (run after batch 18)
```
Read AGENTS.md. Add an inspector to /c/[slug]:
- Each component exports `export const controls = {…}` from demo.tsx, describing its tunable props: number (min/max/step), color (token or custom), select, boolean, text.
- The inspector renders those controls next to the live preview, plus the global theme controls (preset, accent, background, texture, radius, skin, motion).
- Copy React outputs the component with the current values written as prop defaults. Copy HTML outputs the HTML with the values as data-attributes/CSS vars. "Copy prompt" outputs prompt.md with the values filled in.
- State is in the URL hash. Add Playwright tests proving that changing a control changes both the preview and the copied code.
Add `controls` to every existing component. Stop when `pnpm check` is green.
```

## Extra prompt B — MCP + public API (run after batch 21)
```
Read AGENTS.md. Add:
- /api/mcp: a remote MCP server with tools search_components(query, category?, tags?), get_component(slug, format: "react"|"html"|"prompt", values?), list_themes(), get_theme(preset, overrides?).
- /api/search and /api/component/[slug]: read-only JSON, with an OpenAPI file at /openapi.json.
- /llms.txt: a list of categories and components with one-line summaries and links.
Write tests for each tool with recorded expected outputs. No auth, but rate-limit with a simple in-memory token bucket. Stop when `pnpm check` is green.
```
