Build a component component called "Animated Tabs" using React, TypeScript, and Tailwind CSS. No runtime dependencies beyond React.

Accessible tabs with an accent underline that slides and resizes to the active tab, and panels that fade up on change. Arrow keys, Home and End move between tabs with a roving tab index.

## Design & Motion Specification
- **Layout:** Tab row with a bottom hairline (horizontally scrollable if it overflows), panels below; max-width 480px. Must not overflow horizontally at a 360px viewport.
- **Typography:** Display sans 14px/500 tabs, 18px/600 panel titles, mono 13px stats. Two families only: a display sans (Inter Tight / system-ui) and a mono (JetBrains Mono / ui-monospace).
- **Colour Tokens:** Light — canvas #FAFAFA, surface #FFFFFF, border 1px #E4E4E7, ink #0B0C0E, muted #5F6168. Dark — canvas #0B0C0E, surface #141518, border 1px #26272B, ink #F4F4F5, muted #9C9CA3. Single accent #D92D20 (white text on it), used only for the one primary CTA and active-state indicators.
- **Interaction & Physics:** Click or Arrow/Home/End selects a tab; the indicator transforms to the tab's offsetLeft and width/100 over 350ms cubic-bezier(0.16, 1, 0.3, 1); the panel fades up in 300ms. Reduced motion jumps instantly. Animate only transform and opacity, 180–350ms, easing cubic-bezier(0.16, 1, 0.3, 1). Respect prefers-reduced-motion and `html[data-motion="off"]`.

## Editable Zones
- **Change:** Tabs array. Specifically: Tab labels and panel content; Panel stat line; aria-label of the tab list.
- **Keep Intact:** Grid proportions, the single-accent CTA rule, visible :focus-visible rings, ARIA roles/states and keyboard support.
