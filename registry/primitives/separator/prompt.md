# Separator

Build a responsive React control and matching standalone HTML version. Divide a pair of labels along either axis with a single hairline.

- The divider carries the same orientation in its geometry and accessible role.
- A demo button switches orientation with Space or Enter. The separator itself never enters the tab order.
- The rule redraws immediately, including with reduced motion.

Support orientation, accessible label, parent spacing. Use only inherited --tx-* tokens, keep focus visible, and remove movement under reduced motion or data-motion="off". Isolate each instance.
