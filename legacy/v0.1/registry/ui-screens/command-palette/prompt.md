Build a ui-screen component called "Command Palette (⌘K)" using React, TypeScript, and Tailwind CSS. No runtime dependencies beyond React.

A ⌘K / Ctrl+K command palette built on the native dialog element, with live filtering, grouped results and full arrow-key navigation. The active row is marked by a thin accent bar, and choosing an item is announced to screen readers.

## Design & Motion Specification
- **Layout:** Trigger field (max 280px). Dialog is min(560px, 100vw-24px) wide, 12vh from the top, with a search row, a scrollable 300px list and a footer of key hints. Must not overflow horizontally at a 360px viewport.
- **Typography:** Display sans 16px input, 14px rows; mono 11px group labels, shortcuts and footer. Two families only: a display sans (Inter Tight / system-ui) and a mono (JetBrains Mono / ui-monospace).
- **Colour Tokens:** Light — canvas #FAFAFA, surface #FFFFFF, border 1px #E4E4E7, ink #0B0C0E, muted #5F6168. Dark — canvas #0B0C0E, surface #141518, border 1px #26272B, ink #F4F4F5, muted #9C9CA3. Single accent #D92D20 (white text on it), used only for the one primary CTA and active-state indicators.
- **Interaction & Physics:** ⌘K/Ctrl+K toggles; ArrowUp/Down moves aria-activedescendant; Enter selects; Esc or a backdrop click closes and focus returns to the trigger. Opens with a 250ms cubic-bezier(0.16, 1, 0.3, 1) keyframe; reduced motion removes it. Animate only transform and opacity, 180–350ms, easing cubic-bezier(0.16, 1, 0.3, 1). Respect prefers-reduced-motion and `html[data-motion="off"]`.

## Editable Zones
- **Change:** Items and labels. Specifically: Command items (group, label, shortcut, onSelect); Placeholder and trigger label; What happens on select (onSelect / the status text in the HTML version).
- **Keep Intact:** Grid proportions, the single-accent CTA rule, visible :focus-visible rings, ARIA roles/states and keyboard support.
