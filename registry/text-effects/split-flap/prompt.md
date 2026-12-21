Build a component called "Split-Flap Board" using React, TypeScript, and Tailwind CSS. No runtime dependencies beyond React.

An airport-style split-flap board that cycles each character through random glyphs before settling, staggered left to right. A button flips to the next message, and a live region reads the final text.

## Design & Motion Specification
- **Layout:** Centred flex-wrap row of 1.35em × 1.75em cells, 4px gap; button below. Must not overflow horizontally at a 360px viewport.
- **Typography:** Mono 600, clamp(18px, 5vw, 26px), tabular-nums. Two families only: a display sans (Inter Tight / system-ui) and a mono (JetBrains Mono / ui-monospace).
- Use only shared Trivionix tokens for surface, ink, muted, line, accent and accent ink. Inherit theme and mode.
- **Interaction & Physics:** When the board scrolls into view (and on each button press), every cell cycles 5 + 2i random glyphs at 55ms, each with a 180ms rotateX flip, then settles. Reduced motion shows the final text at once. Animate only transform and opacity, 180–350ms, easing cubic-bezier(0.16, 1, 0.3, 1). Respect prefers-reduced-motion and `html[data-motion="off"]`.

## Editable Zones
- **Change:** Messages and labels. Specifically: Messages (data-words separated by |, or the words prop); Character set used for the scramble; Button label.
- **Keep Intact:** Grid proportions, the single-accent CTA rule, visible :focus-visible rings, ARIA roles/states and keyboard support.
