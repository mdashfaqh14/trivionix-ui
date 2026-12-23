// @tx-vanilla
/** Logical sides follow the trigger's writing direction. */
export type FloatingOptions = {
  placement?: "bottom" | "top" | "start" | "end";
  align?: "start" | "center" | "end";
  gap?: number;
  /** Omit to use the overlay's natural width. */
  width?: "trigger" | number;
  /** Viewport coordinates for pointer-initiated context menus. */
  point?: { x: number; y: number };
};

const cleanups = new WeakMap<HTMLElement, () => void>();

/** Release listeners and leave the top layer. Visibility remains caller-owned. */
export function stopFloating(panel: HTMLElement) {
  cleanups.get(panel)?.();
}

/** Call after revealing the panel. Dispose when it closes or unmounts. */
export function floatPanel(
  trigger: HTMLElement,
  panel: HTMLElement,
  {
    placement = "bottom",
    align = "start",
    gap = 6,
    width,
    point,
  }: FloatingOptions = {},
) {
  stopFloating(panel);
  const before = panel.getAttribute("style");
  const native = typeof panel.showPopover === "function";
  const previousPopover = panel.getAttribute("popover");
  const { style } = panel;
  Object.assign(style, {
    position: "fixed",
    inset: "auto",
    margin: "0",
    boxSizing: "border-box",
    overflow: "auto",
    overscrollBehavior: "contain",
    zIndex: "1000",
    minWidth: "0",
    minHeight: "0",
  });
  panel.dataset.txFloating = "";
  if (native) {
    panel.setAttribute("popover", "manual");
    panel.showPopover();
  }
  const visibility = style.visibility;
  function update() {
    const rect = point
      ? new DOMRect(point.x, point.y, 0, 0)
      : trigger.getBoundingClientRect();
    const rtl = getComputedStyle(trigger).direction === "rtl";
    const viewport = window.visualViewport;
    const left = (viewport?.offsetLeft ?? 0) + 8,
      top = (viewport?.offsetTop ?? 0) + 8;
    const right =
      left + (viewport?.width ?? document.documentElement.clientWidth) - 16;
    const bottom = top + (viewport?.height ?? window.innerHeight) - 16;
    // Keep measuring an offscreen anchor, but never pin its overlay to the edge.
    // Nested popovers also follow the visibility of the parent menu.
    const outside =
      !point &&
      (rect.right <= left - 8 ||
        rect.bottom <= top - 8 ||
        rect.left >= right + 8 ||
        rect.top >= bottom + 8 ||
        getComputedStyle(trigger).visibility === "hidden");
    style.visibility = outside ? "hidden" : visibility;
    style.maxWidth = Math.max(0, right - left) + "px";
    if (width !== undefined)
      style.width = (width === "trigger" ? rect.width : width) + "px";
    const w = panel.offsetWidth;
    const desired =
      panel.scrollHeight + panel.offsetHeight - panel.clientHeight;
    const space = {
      left: rect.left - left - gap,
      right: right - rect.right - gap,
      top: rect.top - top - gap,
      bottom: bottom - rect.bottom - gap,
    };
    const opposite = {
      left: "right",
      right: "left",
      top: "bottom",
      bottom: "top",
    } as const;
    let side: keyof typeof space =
      placement === "start"
        ? rtl
          ? "right"
          : "left"
        : placement === "end"
          ? rtl
            ? "left"
            : "right"
          : placement;
    if (side === "left" || side === "right") {
      if (space[side] < w)
        side = space[opposite[side]] >= w ? opposite[side] : "bottom";
    }
    if (
      (side === "bottom" || side === "top") &&
      space[side] < desired &&
      space[opposite[side]] > space[side]
    )
      side = opposite[side];
    const horizontal = side === "left" || side === "right";
    const available = horizontal ? bottom - top : Math.max(48, space[side]);
    style.maxHeight =
      Math.max(0, Math.floor(Math.min(available, bottom - top))) + "px";
    const h = panel.offsetHeight;
    const fraction = align === "center" ? 0.5 : align === "end" ? 1 : 0;
    const x =
      side === "right"
        ? rect.right + gap
        : side === "left"
          ? rect.left - gap - w
          : rect.left + (rect.width - w) * (rtl ? 1 - fraction : fraction);
    const y =
      side === "top"
        ? rect.top - gap - h
        : side === "bottom"
          ? rect.bottom + gap
          : rect.top + (rect.height - h) * fraction;
    style.left = Math.max(left, Math.min(x, right - w)) + "px";
    style.top = Math.max(top, Math.min(y, bottom - h)) + "px";
    panel.dataset.placement = side;
  }
  update();
  const observer = new ResizeObserver(update);
  observer.observe(trigger);
  observer.observe(panel);
  window.addEventListener("scroll", update, true);
  window.addEventListener("resize", update);
  window.visualViewport?.addEventListener("resize", update);
  window.visualViewport?.addEventListener("scroll", update);
  const cleanup = () => {
    if (cleanups.get(panel) !== cleanup) return;
    cleanups.delete(panel);
    observer.disconnect();
    window.removeEventListener("scroll", update, true);
    window.removeEventListener("resize", update);
    window.visualViewport?.removeEventListener("resize", update);
    window.visualViewport?.removeEventListener("scroll", update);
    if (native && panel.matches(":popover-open")) panel.hidePopover();
    if (previousPopover === null) panel.removeAttribute("popover");
    else panel.setAttribute("popover", previousPopover);
    if (before === null) panel.removeAttribute("style");
    else panel.setAttribute("style", before);
    delete panel.dataset.txFloating;
    delete panel.dataset.placement;
  };
  cleanups.set(panel, cleanup);
  return cleanup;
}
