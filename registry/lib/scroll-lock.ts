// @tx-vanilla
// Each document owns its lock count, including embedded previews.
const locks = new WeakMap<Document, { count: number; restore: () => void }>();

/** Prevent page scrolling until the last owner releases its lock. */
export function lockScroll(doc: Document = document) {
  let state = locks.get(doc);
  if (!state) {
    const root = doc.documentElement.style,
      body = doc.body.style;
    const previous = {
      root: root.overflow,
      body: body.overflow,
      gutter: root.scrollbarGutter,
      margin: root.marginRight,
    };
    const width = doc.documentElement.offsetWidth;
    const computed = doc.defaultView?.getComputedStyle(doc.documentElement);
    const margin = parseFloat(computed?.marginRight ?? "0") || 0;
    const both = computed?.scrollbarGutter?.includes("both-edges");
    root.scrollbarGutter = both ? "stable both-edges" : "stable";
    root.overflow = body.overflow = "hidden";
    // On short pages stable creates a new gutter. Keep the original content width
    // in that case without pinning the document to a fixed viewport size.
    const reserved = width - doc.documentElement.offsetWidth;
    if (reserved > 0) root.marginRight = margin - reserved + "px";
    state = {
      count: 0,
      restore() {
        root.overflow = previous.root;
        body.overflow = previous.body;
        root.scrollbarGutter = previous.gutter;
        if (reserved > 0) root.marginRight = previous.margin;
      },
    };
    locks.set(doc, state);
  }
  state.count++;
  let held = true;
  return () => {
    if (!held) return;
    held = false;
    if (--state.count === 0) {
      state.restore();
      locks.delete(doc);
    }
  };
}
