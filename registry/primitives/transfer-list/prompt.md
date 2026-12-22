# Transfer List

Build a responsive React control and matching standalone HTML version. Assemble a survey route by moving stops between available and included lists.

- Each list has its own selection and action so the direction is unambiguous.
- Tab reaches each row, Space marks stops and Enter moves the checked items. A live result reports the count.
- A stacked layout fits small screens. Reduced motion skips button feedback.

Support stops, initial selection, disabled state. Use only inherited --tx-* tokens, keep focus visible, and remove movement under reduced motion or data-motion="off". Isolate each instance.
