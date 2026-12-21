Build a hero component called "Staggered Text Reveal" using React, TypeScript, and Tailwind CSS. No runtime dependencies beyond React.

An editorial headline and paragraph that rise word by word from behind a mask when they scroll into view, staggered 35ms per word. The full stop is the only accent, and a Replay button runs it again.

## Design & Motion Specification
- **Layout:** Single left-aligned column, max-width 640px. Must not overflow horizontally at a 360px viewport.
- **Typography:** Display sans clamp(32px, 7vw, 56px)/600 headline; 16px/1.6 body; mono 12px eyebrow. Two families only: a display sans (Inter Tight / system-ui) and a mono (JetBrains Mono / ui-monospace).
- **Colour Tokens:** Light — canvas #FAFAFA, surface #FFFFFF, border 1px #E4E4E7, ink #0B0C0E, muted #5F6168. Dark — canvas #0B0C0E, surface #141518, border 1px #26272B, ink #F4F4F5, muted #9C9CA3. Single accent #D92D20 (white text on it), used only for the one primary CTA and active-state indicators.
- **Interaction & Physics:** When the section crosses 35% visibility, words animate transform + opacity over 650ms cubic-bezier(0.16, 1, 0.3, 1) with index × 35ms delay. Reduced motion shows the text immediately. Animate only transform and opacity, 180–350ms, easing cubic-bezier(0.16, 1, 0.3, 1). Respect prefers-reduced-motion and `html[data-motion="off"]`.

## Editable Zones
- **Change:** Copy, delay. Specifically: Eyebrow, headline and paragraph; Stagger delay (35ms per word); Whether the full stop is in the accent colour.
- **Keep Intact:** Grid proportions, the single-accent CTA rule, visible :focus-visible rings, ARIA roles/states and keyboard support.
