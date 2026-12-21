"use client";
import { useSyncExternalStore } from "react";
const query = "(prefers-reduced-motion: reduce)";
function subscribe(change: () => void) {
  const media = matchMedia(query);
  media.addEventListener("change", change);
  const observer = new MutationObserver(change);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-motion"],
  });
  return () => {
    media.removeEventListener("change", change);
    observer.disconnect();
  };
}
function reduced() {
  return (
    matchMedia(query).matches ||
    document.documentElement.dataset.motion === "off"
  );
}
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, reduced, () => true);
}
