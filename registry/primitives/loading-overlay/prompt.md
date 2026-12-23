# Loading Overlay

Build a responsive React control and matching standalone HTML version. Block interaction with a busy section and label the work in progress.

- Confine the overlay to its own region.
- Use inert to exclude covered controls from keyboard and pointer interaction.
- Reuse the spinner and keep the announcement outside the busy content.

Support child content, loading message, busy state. Use only inherited --tx-* tokens, keep focus visible, and remove movement under reduced motion or data-motion="off". Isolate each instance.
