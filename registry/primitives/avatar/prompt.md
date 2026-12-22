# Avatar

Build a responsive React control and matching standalone HTML version. Identify a person or team at a glance and optionally open the full roster.

- A static portrait is announced by name. Larger groups summarize the first two names and remaining count.
- Lazy images sit over initials that stay visible on failure. Solid, divided and hollow dots distinguish presence states.
- Enter and Space reveal the optional roster, Escape dismisses it, and reduced motion removes the lift.

Support member names and photo URLs, status and size, group interaction. Use only inherited --tx-* tokens, keep focus visible, and remove movement under reduced motion or data-motion="off". Isolate each instance.
