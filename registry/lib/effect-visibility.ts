// @tx-vanilla
/** Own visibility and motion listeners for one decorative layer. */
export function observeEffect(layer: HTMLElement, follow = false) {
  const host = layer.parentElement!;
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  function sync() {
    const reduced =
      media.matches ||
      document.documentElement.dataset.motion === "off" ||
      layer.dataset.motion === "off";
    layer.toggleAttribute(
      "data-running",
      visible && !document.hidden && !reduced,
    );
    // A host may have called play() directly, overriding animation-play-state.
    // Reconcile the actual timelines too, preserving their current positions.
    for (const animation of layer.getAnimations({ subtree: true })) {
      if (!(animation instanceof CSSAnimation)) continue;
      if (layer.hasAttribute("data-running")) animation.play();
      else animation.pause();
    }
    if (reduced) reset();
  }
  function move(e: PointerEvent) {
    if (!layer.hasAttribute("data-running")) return;
    const rect = layer.getBoundingClientRect();
    layer.style.setProperty("--spot-x", e.clientX - rect.left + "px");
    layer.style.setProperty("--spot-y", e.clientY - rect.top + "px");
  }
  function reset() {
    layer.style.removeProperty("--spot-x");
    layer.style.removeProperty("--spot-y");
  }
  const observer = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    sync();
  });
  observer.observe(layer);
  document.addEventListener("visibilitychange", sync);
  media.addEventListener("change", sync);
  const settings = new MutationObserver(sync);
  for (const target of [document.documentElement, layer])
    settings.observe(target, { attributeFilter: ["data-motion"] });
  if (follow) {
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", reset);
  }
  return () => {
    observer.disconnect();
    settings.disconnect();
    document.removeEventListener("visibilitychange", sync);
    media.removeEventListener("change", sync);
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerleave", reset);
    layer.removeAttribute("data-running");
    reset();
  };
}
