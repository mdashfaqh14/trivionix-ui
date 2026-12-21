Build a pricing component called "Pricing Card with Billing Toggle" using React, TypeScript, and Tailwind CSS. No runtime dependencies beyond React.

A single pricing card with an accessible monthly/annual switch; the price rolls vertically to its new value when the switch flips. It has one feature list and exactly one primary CTA.

## Design & Motion Specification
- **Layout:** Card max-width 360px, 28px padding, 20px radius; switch row, price, note, divided feature list, full-width CTA. Must not overflow horizontally at a 360px viewport.
- **Typography:** Display sans 64px/600 tabular price; mono 13px plan name and note; 14px features. Two families only: a display sans (Inter Tight / system-ui) and a mono (JetBrains Mono / ui-monospace).
- **Colour Tokens:** Light — canvas #FAFAFA, surface #FFFFFF, border 1px #E4E4E7, ink #0B0C0E, muted #5F6168. Dark — canvas #0B0C0E, surface #141518, border 1px #26272B, ink #F4F4F5, muted #9C9CA3. Single accent #D92D20 (white text on it), used only for the one primary CTA and active-state indicators.
- **Interaction & Physics:** The role=switch button toggles aria-checked; the thumb moves 18px over 300ms; the price animates translateY(±40%) → 0 with opacity via WAAPI using cubic-bezier(0.16, 1, 0.3, 1). Reduced motion swaps instantly. Animate only transform and opacity, 180–350ms, easing cubic-bezier(0.16, 1, 0.3, 1). Respect prefers-reduced-motion and `html[data-motion="off"]`.

## Editable Zones
- **Change:** Prices, copy, features, CTA. Specifically: Plan name, description and features; Monthly / annual price and annual billing note; CTA label and href.
- **Keep Intact:** Grid proportions, the single-accent CTA rule, visible :focus-visible rings, ARIA roles/states and keyboard support.
