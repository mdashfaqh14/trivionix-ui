Build a component component called "Perspective Tilt Card" using React, TypeScript, and Tailwind CSS. No runtime dependencies beyond React.

A metric card that tilts up to 8° toward the pointer in 3D while a soft highlight tracks the cursor across its surface. It shows a tabular p95 latency figure with a mono sparkline of bars.

## Design & Motion Specification
- **Layout:** Card max-width 340px, 24px padding, 18px radius; header row, metric, copy, 36px bar strip. Must not overflow horizontally at a 360px viewport.
- **Typography:** Display sans for metric (clamp 48–64px/600) and body (14px); mono 12px uppercase for eyebrow. Two families only: a display sans (Inter Tight / system-ui) and a mono (JetBrains Mono / ui-monospace).
- **Colour Tokens:** Light — canvas #FAFAFA, surface #FFFFFF, border 1px #E4E4E7, ink #0B0C0E, muted #5F6168. Dark — canvas #0B0C0E, surface #141518, border 1px #26272B, ink #F4F4F5, muted #9C9CA3. Single accent #D92D20 (white text on it), used only for the one primary CTA and active-state indicators.
- **Interaction & Physics:** pointermove sets --rx/--ry (±8°) and glare position --gx/--gy; pointerleave returns to 0 with a 350ms cubic-bezier(0.16, 1, 0.3, 1). Reduced motion keeps the highlight but disables tilt. Animate only transform and opacity, 180–350ms, easing cubic-bezier(0.16, 1, 0.3, 1). Respect prefers-reduced-motion and `html[data-motion="off"]`.

## Editable Zones
- **Change:** Metric content, bars, maximum tilt. Specifically: Eyebrow, value and unit; Description copy; The 12 bar heights (bars prop).
- **Keep Intact:** Grid proportions, the single-accent CTA rule, visible :focus-visible rings, ARIA roles/states and keyboard support.
