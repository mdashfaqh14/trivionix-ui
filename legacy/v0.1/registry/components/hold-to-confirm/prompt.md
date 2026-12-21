Build a component component called "Hold to Confirm" using React, TypeScript, and Tailwind CSS. No runtime dependencies beyond React.

A destructive-action button that only fires after the user holds it for 1.4 seconds, with an accent fill sweeping left to right as progress. Releasing early springs the fill back; Space and Enter work the same as a pointer hold.

## Design & Motion Specification
- **Layout:** Single centred pill button, inline-flex, 14px vertical / 22px horizontal padding, hint text centred 12px below. Must not overflow horizontally at a 360px viewport.
- **Typography:** Display sans 15px/500, tracking -0.01em; hint 12px muted. Two families only: a display sans (Inter Tight / system-ui) and a mono (JetBrains Mono / ui-monospace).
- **Colour Tokens:** Light — canvas #FAFAFA, surface #FFFFFF, border 1px #E4E4E7, ink #0B0C0E, muted #5F6168. Dark — canvas #0B0C0E, surface #141518, border 1px #26272B, ink #F4F4F5, muted #9C9CA3. Single accent #D92D20 (white text on it), used only for the one primary CTA and active-state indicators.
- **Interaction & Physics:** Pointer down or Space/Enter keydown starts a rAF loop; fill scaleX(progress). Release before 100% snaps back with a 350ms cubic-bezier(0.16, 1, 0.3, 1) transition. At 100% the label swaps, a polite live region announces it, and it resets after 2s. Reduced motion removes the press scale and release easing; the hold still works. Animate only transform and opacity, 180–350ms, easing cubic-bezier(0.16, 1, 0.3, 1). Respect prefers-reduced-motion and `html[data-motion="off"]`.

## Editable Zones
- **Change:** Labels, duration, reset delay and the confirm handler. Specifically: Idle and confirmed labels (data-label / data-done, or label / confirmedLabel props); Hold duration (data-duration / duration, default 1400ms); onConfirm handler, or listen for the tx:confirm event in the HTML version.
- **Keep Intact:** Grid proportions, the single-accent CTA rule, visible :focus-visible rings, ARIA roles/states and keyboard support.
