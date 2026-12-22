# File Input

Build a responsive React control and matching standalone HTML version. Read a dropped file locally and preview a photo or a short text excerpt.

- The native picker fills the drop zone. Enter or Space opens it, and the next button removes a selection.
- A progress meter follows local file reads. Status text reports completion, size errors and failures without sending data anywhere.
- Reduced motion keeps the progress value and removes the drop cue transition.

Support file size limit, prompt, progress. Use only inherited --tx-* tokens, keep focus visible, and remove movement under reduced motion or data-motion="off". Isolate each instance.
