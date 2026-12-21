Build a section component called "Number Ticker Stats" using React, TypeScript, and Tailwind CSS. No runtime dependencies beyond React.

A four-up KPI strip whose numbers count up with an exponential ease-out when they scroll into view, using tabular figures so the width never jitters. Screen readers get the final values straight away.

## Design & Motion Specification
- **Layout:** 4-column definition list between hairline rules; 2 × 2 under 720px. Must not overflow horizontally at a 360px viewport.
- **Typography:** Display sans clamp(32px, 6vw, 48px)/600 tabular-nums; mono 12px labels and notes. Two families only: a display sans (Inter Tight / system-ui) and a mono (JetBrains Mono / ui-monospace).
- **Colour Tokens:** Light — canvas #FAFAFA, surface #FFFFFF, border 1px #E4E4E7, ink #0B0C0E, muted #5F6168. Dark — canvas #0B0C0E, surface #141518, border 1px #26272B, ink #F4F4F5, muted #9C9CA3. Single accent #D92D20 (white text on it), used only for the one primary CTA and active-state indicators.
- **Interaction & Physics:** IntersectionObserver at 50% starts a 1400ms rAF count with easeOutExpo. Visually hidden text holds the final value; reduced motion renders it immediately. Animate only transform and opacity, 180–350ms, easing cubic-bezier(0.16, 1, 0.3, 1). Respect prefers-reduced-motion and `html[data-motion="off"]`.

## Editable Zones
- **Change:** Stats array, duration. Specifically: Stat labels, values, decimals and units; Notes (wrap a word in ** to show it in the accent colour); Count-up duration.
- **Keep Intact:** Grid proportions, the single-accent CTA rule, visible :focus-visible rings, ARIA roles/states and keyboard support.
