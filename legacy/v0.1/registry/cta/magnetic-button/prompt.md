Build a cta component called "Magnetic Button" using React, TypeScript, and Tailwind CSS. No runtime dependencies beyond React.

The single primary CTA, which leans toward the pointer inside a generous hit zone while its label moves a little less for parallax depth. Touch, keyboard and reduced-motion users get a normal, still button.

## Design & Motion Specification
- **Layout:** Inline-block hit zone with 28px padding around one pill link. Must not overflow horizontally at a 360px viewport.
- **Typography:** Display sans 15px/600, tracking -0.01em, arrow icon 16px. Two families only: a display sans (Inter Tight / system-ui) and a mono (JetBrains Mono / ui-monospace).
- **Colour Tokens:** Light — canvas #FAFAFA, surface #FFFFFF, border 1px #E4E4E7, ink #0B0C0E, muted #5F6168. Dark — canvas #0B0C0E, surface #141518, border 1px #26272B, ink #F4F4F5, muted #9C9CA3. Single accent #D92D20 (white text on it), used only for the one primary CTA and active-state indicators.
- **Interaction & Physics:** pointermove inside the zone translates the button by offset × strength and the label by offset × strength × 0.35; pointerleave springs back over 350ms with cubic-bezier(0.16, 1, 0.3, 1). Skipped for touch pointers and when reduced motion is on. Animate only transform and opacity, 180–350ms, easing cubic-bezier(0.16, 1, 0.3, 1). Respect prefers-reduced-motion and `html[data-motion="off"]`.

## Editable Zones
- **Change:** Label, link, strength. Specifically: CTA label text; CTA href; Pull strength (data-strength / strength, 0–1).
- **Keep Intact:** Grid proportions, the single-accent CTA rule, visible :focus-visible rings, ARIA roles/states and keyboard support.
