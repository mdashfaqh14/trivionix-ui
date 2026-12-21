# Switch

Build a responsive React control and matching standalone HTML version. Set quiet hours with a spring thumb that settles against either end of its track.

- A persistent label keeps the setting name stable while the state changes.
- A native button supports Enter and Space, with aria-checked reporting the result.
- The thumb travels on a transform with a short overshoot. Reduced motion switches ends instantly.

Support label, initial state, disabled state. Use only inherited --tx-* tokens, keep focus visible, and remove movement under reduced motion or data-motion="off". Isolate each instance.
