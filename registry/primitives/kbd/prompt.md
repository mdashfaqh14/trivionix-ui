# Kbd

Build a responsive React control and matching standalone HTML version. Teach a shortcut with raised keycaps that respond when practiced.

- Semantic keycaps keep the sequence readable in static instructions.
- In practice mode, focus the example and type the chord or activate the button to test it. A live counter confirms each press.
- A pressed key settles by two pixels. Reduced motion removes the transition.

Support key names, practice mode, feedback callback. Use only inherited --tx-* tokens, keep focus visible, and remove movement under reduced motion or data-motion="off". Isolate each instance.
