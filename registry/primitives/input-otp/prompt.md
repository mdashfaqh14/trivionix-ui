# Input Otp

Build a responsive React control and matching standalone HTML version. Enter a six-digit access code one digit at a time or paste the entire code.

- The code is split across named numeric inputs with one visible digit per slot.
- Typing advances focus. Left and Right revisit a digit, and Backspace clears the previous slot when empty.
- The active outline remains visible without motion and the error message explains how to retry.

Support length, initial digits, validation message. Use only inherited --tx-* tokens, keep focus visible, and remove movement under reduced motion or data-motion="off". Isolate each instance.
