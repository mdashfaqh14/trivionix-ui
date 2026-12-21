Build a section component called "Spotlight Bento Grid" using React, TypeScript, and Tailwind CSS. No runtime dependencies beyond React.

A 6-column bento feature grid where a soft accent spotlight follows the pointer across every cell at once, and the hovered cell's border warms toward the accent. Each cell has a small mono visual: a command line, keycaps, bars or a big number.

## Design & Motion Specification
- **Layout:** 6-column grid, 12px gap; row 1 spans 4 + 2, row 2 spans 2 + 2 + 2; one column under 720px. Must not overflow horizontally at a 360px viewport.
- **Typography:** Display sans clamp(28–40px)/600 headline, 17px/600 cell titles, 14px body; mono for the code and keycaps. Two families only: a display sans (Inter Tight / system-ui) and a mono (JetBrains Mono / ui-monospace).
- Use only shared Trivionix tokens for surface, ink, muted, line, accent and accent ink. Inherit theme and mode.
- **Interaction & Physics:** pointermove on the grid sets --mx/--my per cell inside requestAnimationFrame; the glow fades in over 280ms on grid hover and the cell border transitions over 280ms. Reduced motion removes the fades. Animate only transform and opacity, 180–350ms, easing cubic-bezier(0.16, 1, 0.3, 1). Respect prefers-reduced-motion and `html[data-motion="off"]`.

## Editable Zones
- **Change:** Copy, cells, spans. Specifically: Headline and eyebrow; Cell titles, copy and visuals (cells prop); Cell spans (2, 3, 4 or 6 of 6 columns).
- **Keep Intact:** Grid proportions, the single-accent CTA rule, visible :focus-visible rings, ARIA roles/states and keyboard support.
