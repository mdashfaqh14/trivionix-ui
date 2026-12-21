Build a section component called "Logo Marquee" using React, TypeScript, and Tailwind CSS. No runtime dependencies beyond React.

An infinite, edge-faded marquee of customer wordmarks that pauses on hover or focus. With reduced motion it becomes a static, centred wrap of the same logos.

## Design & Motion Specification
- **Layout:** Max-width 720px, centred eyebrow, a viewport with the mask fade and two flex tracks with a 44px gap. Must not overflow horizontally at a 360px viewport.
- **Typography:** Display sans 19px/600 wordmarks; mono 12px uppercase eyebrow. Two families only: a display sans (Inter Tight / system-ui) and a mono (JetBrains Mono / ui-monospace).
- Use only shared Trivionix tokens for surface, ink, muted, line, accent and accent ink. Inherit theme and mode.
- **Interaction & Physics:** Linear translateX loop; animation-play-state paused on hover and focus-within. Reduced motion hides the duplicate track, stops the loop and wraps the logos. Animate only transform and opacity, 180–350ms, easing cubic-bezier(0.16, 1, 0.3, 1). Respect prefers-reduced-motion and `html[data-motion="off"]`.

## Editable Zones
- **Change:** Logos, eyebrow, speed. Specifically: Logo names and marks (replace the SVGs with your customers' logos); Eyebrow text; Loop duration.
- **Keep Intact:** Grid proportions, the single-accent CTA rule, visible :focus-visible rings, ARIA roles/states and keyboard support.
