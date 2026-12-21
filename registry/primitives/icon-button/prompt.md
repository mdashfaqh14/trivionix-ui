# Icon Button

Build a responsive React control and matching standalone HTML version. Keep a reading list close with a square bookmark toggle and a dismissible tooltip.

- The bookmark fills in place so its silhouette stays familiar.
- The tooltip and accessible name share one label. Hover or focus reveals it and Escape hides it.
- Space and Enter toggle the pressed state. Reduced motion removes the tooltip transition.

Support tooltip, icon, initial selection. Use only inherited --tx-* tokens, keep focus visible, and remove movement under reduced motion or data-motion="off". Isolate each instance.
