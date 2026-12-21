# Textarea Autosize

Build a responsive React control and matching standalone HTML version. Write a field note in a growing text area with a live character budget.

- A persistent label and tabular count share the header so the counter never moves as lines wrap.
- Content determines height. A scroll-height fallback handles older browsers without animating dimensions.
- Enter adds lines and deleting text contracts the field. A native length limit and associated counter track the budget.

Support limit, initial note, label. Use only inherited --tx-* tokens, keep focus visible, and remove movement under reduced motion or data-motion="off". Isolate each instance.
