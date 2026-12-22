# Badge

Build a responsive React control and matching standalone HTML version. Show a review status or let a reader remove and restore it as a filter.

- A dot marks status and a named action distinguishes an editable chip.
- After removal, focus moves to Undo. Enter restores the chip and its focus.
- A short press scales the close mark. Reduced motion keeps the focus transfer.

Support status label, tone, removable state. Use only inherited --tx-* tokens, keep focus visible, and remove movement under reduced motion or data-motion="off". Isolate each instance.
