Build a component component called "Card Fan" using React, TypeScript, and Tailwind CSS. No runtime dependencies beyond React.

A stack of four project cards that fans out into an arc on hover or keyboard focus, with the hovered card lifting 10px. Each card is a real link, so tabbing through spreads the deck too.

## Design & Motion Specification
- **Layout:** Centred 250px-tall stage, 150×200 cards absolutely positioned; spread scaled to 45% under 480px so nothing overflows at 360px. Must not overflow horizontally at a 360px viewport.
- **Typography:** Display sans 18px/600 titles, mono 12px index. Two families only: a display sans (Inter Tight / system-ui) and a mono (JetBrains Mono / ui-monospace).
- **Colour Tokens:** Light — canvas #FAFAFA, surface #FFFFFF, border 1px #E4E4E7, ink #0B0C0E, muted #5F6168. Dark — canvas #0B0C0E, surface #141518, border 1px #26272B, ink #F4F4F5, muted #9C9CA3. Single accent #D92D20 (white text on it), used only for the one primary CTA and active-state indicators.
- **Interaction & Physics:** Group hover or focus-within moves each card to translateX(x·spread) translateY(y) rotate(r); individual hover adds translate 0 -10px. 350ms cubic-bezier(0.16, 1, 0.3, 1). Reduced motion removes the transitions. Animate only transform and opacity, 180–350ms, easing cubic-bezier(0.16, 1, 0.3, 1). Respect prefers-reduced-motion and `html[data-motion="off"]`.

## Editable Zones
- **Change:** Cards array, gap. Specifically: Card titles, meta lines and links; Spread distance (--x / gap); Replace the hatched art block with a project thumbnail.
- **Keep Intact:** Grid proportions, the single-accent CTA rule, visible :focus-visible rings, ARIA roles/states and keyboard support.
