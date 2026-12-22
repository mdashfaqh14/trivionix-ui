# Tooltip

Build a responsive React control and matching standalone HTML version. Reveal a scale hint next to a map label without moving the surrounding layout.

- The button refers to the hint by a unique description ID.
- Hover, focus or tap reveals the text. A pointer bridge keeps it open while reading. Escape dismisses it.
- Only the hint fades in. Reduced motion makes the text available immediately.

Support hint text, trigger label, placement. Use only inherited --tx-* tokens, keep focus visible, and remove movement under reduced motion or data-motion="off". Isolate each instance.
