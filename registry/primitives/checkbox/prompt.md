# Checkbox

Build a responsive React control and matching standalone HTML version. Turn a mixed selection into a clear yes or no with a two-stroke checkmark.

- The native checkbox owns form submission, focus and Space activation.
- A horizontal bar marks the indeterminate state. Two short lines draw the check with successive scale transforms.
- The full label is clickable. Reduced motion shows the final mark immediately.

Support initial state, label, form value. Use only inherited --tx-* tokens, keep focus visible, and remove movement under reduced motion or data-motion="off". Isolate each instance.
