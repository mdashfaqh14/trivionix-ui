"use client";
import { useMemo, useSyncExternalStore } from "react";
import { decode, encode, initial, type Settings } from "./theme";
const signal = "tx-settings";
function subscribe(refresh: () => void) {
  const events = ["hashchange", "popstate", "storage", signal];
  const media = matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", refresh);
  for (const event of events) window.addEventListener(event, refresh);
  return () => {
    media.removeEventListener("change", refresh);
    for (const event of events) window.removeEventListener(event, refresh);
  };
}
function snapshot() {
  let saved = "";
  try {
    saved = localStorage.getItem("tx-appearance") ?? "";
  } catch {}
  const hash = new URLSearchParams(location.hash.slice(1));
  for (const [key, value] of new URLSearchParams(saved))
    if (!hash.has(key)) hash.set(key, value);
  return hash.toString();
}
function update(s: Settings, remember = false) {
  if (remember)
    try {
      localStorage.setItem(
        "tx-appearance",
        new URLSearchParams({ motion: s.motion, mode: s.mode }).toString(),
      );
    } catch {}
  history.replaceState(history.state, "", "#" + encode(s));
  window.dispatchEvent(new Event(signal));
}
export function useSettings() {
  const data = useSyncExternalStore(subscribe, snapshot, () => "");
  const dark = useSyncExternalStore(
    subscribe,
    () => matchMedia("(prefers-color-scheme: dark)").matches,
    () => false,
  );
  const s = useMemo(() => decode(data), [data]);
  const mode = s.mode === "system" ? (dark ? "dark" : "light") : s.mode;
  const set = (values: Partial<Settings>, remember = false) =>
    update({ ...s, ...values }, remember);
  return {
    s,
    set,
    mode,
    hash: data ? "#" + encode(s) : "",
    reset: () => update(initial),
  };
}
export type Studio = ReturnType<typeof useSettings>;
