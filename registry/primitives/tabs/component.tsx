"use client";
import {
  type CSSProperties,
  useState,
  useLayoutEffect,
  useId,
  useRef,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type TabsProps = {
  /** Tabs in display order with stable IDs. */
  items?: {
    id: string;
    label: string;
    content: ReactNode;
    disabled?: boolean;
  }[];
  /** Accessible group name. */
  label?: string;
  /** Shape of the selected marker. */
  variant?: "underline" | "pill" | "segmented";
  /** Initial tab ID. Defaults to the first enabled tab. */
  defaultValue?: string;
  /** Report active tab changes. */
  onValueChange?: (id: string) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Tabs({
  items = [],
  label = "Sections",
  variant = "underline",
  defaultValue = "",
  onValueChange = () => {},
  className = "",
  style = {},
}: TabsProps) {
  const reduced = useReducedMotion();
  const list = useRef<HTMLDivElement>(null),
    marker = useRef<HTMLElement>(null),
    base = useId(),
    [value, set] = useState(defaultValue);
  const enabled = items.filter((t) => !t.disabled).map((t) => t.id),
    active = enabled.includes(value) ? value : enabled[0];
  function choose(id: string) {
    if (id !== active) {
      set(id);
      onValueChange(id);
    }
  }
  useLayoutEffect(() => {
    const host = list.current,
      bar = marker.current;
    if (!host || !bar) return;
    const measure = () => {
      const tab = host.querySelector<HTMLButtonElement>("[aria-selected=true]");
      if (!tab) {
        bar.style.transform = "scaleX(0)";
        return;
      }
      bar.style.transform =
        "translateX(" +
        tab.offsetLeft +
        "px) scaleX(" +
        tab.offsetWidth / 100 +
        ")";
      bar.dataset.ready = "";
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(host);
    host.querySelectorAll("button").forEach((tab) => observer.observe(tab));
    return () => observer.disconnect();
  }, [active, items, variant]);
  if (!items.length) return null;
  return (
    <>
      <style>{`.tx-tabs{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-tabs:focus-visible,.tx-tabs :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-tabs button{cursor:pointer}
 .tx-tabs{width:100%}.tx-tabs [role=tablist]{position:relative;display:flex;gap:3px;overflow-x:auto;padding:4px;isolation:isolate}.tx-tabs button{font:inherit;padding:9px 12px;white-space:nowrap;flex:none}.tx-tabs button:disabled{cursor:default;text-decoration:line-through;color:var(--tx-muted)}.tx-tabs button:focus-visible{outline-offset:1px}.tx-tabs [role=tabpanel]{padding:16px 5px 5px;overflow-wrap:anywhere}.tx-tabs i{position:absolute;z-index:-1;bottom:4px;left:0;width:100px;transform-origin:left;transform:scaleX(0);height:3px;background:var(--tx-accent)}.tx-tabs i[data-ready]{transition:transform var(--tx-dur) var(--tx-ease)}.tx-tabs:not([data-variant=underline]) i{top:4px;height:auto;border-radius:999px}.tx-tabs:not([data-variant=underline]) [aria-selected=true]{color:var(--tx-accent-ink)}.tx-tabs[data-variant=segmented] [role=tablist]{background:var(--tx-surface);border-radius:var(--tx-radius)}.tx-tabs[data-variant=segmented] button{flex:1}.tx-tabs[data-variant=segmented] i{border-radius:var(--tx-radius)}
 @media(prefers-reduced-motion:reduce){.tx-tabs,.tx-tabs *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-tabs,.tx-tabs[data-motion=off],[data-motion=off] .tx-tabs *,.tx-tabs[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-tabs " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        data-variant={variant}
      >
        <div role="tablist" aria-label={label} ref={list}>
          <i aria-hidden="true" ref={marker} />
          {items.map(({ id, label, disabled }, i) => (
            <button
              role="tab"
              type="button"
              id={base + "-tab-" + i}
              key={id}
              disabled={disabled}
              tabIndex={id === active ? 0 : -1}
              aria-selected={id === active}
              aria-controls={base + "-panel-" + i}
              onClick={() => choose(id)}
              onKeyDown={(event) => {
                const pos = enabled.indexOf(id);
                const next = (
                  {
                    ArrowRight: (pos + 1) % enabled.length,
                    ArrowLeft: (pos + enabled.length - 1) % enabled.length,
                    Home: 0,
                    End: enabled.length - 1,
                  } as Record<string, number>
                )[event.key];
                if (next === undefined) return;
                event.preventDefault();
                choose(enabled[next]);
                list.current
                  ?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)")
                  [next]?.focus();
              }}
            >
              {label}
            </button>
          ))}
        </div>
        {items.map(({ id, content }, i) => (
          <div
            key={id}
            role="tabpanel"
            id={base + "-panel-" + i}
            aria-labelledby={base + "-tab-" + i}
            tabIndex={0}
            hidden={id !== active}
          >
            {content}
          </div>
        ))}
      </div>
    </>
  );
}
export default Tabs;
