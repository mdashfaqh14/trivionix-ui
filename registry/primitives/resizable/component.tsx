"use client";
import {
  type CSSProperties,
  useRef,
  useId,
  useLayoutEffect,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type ResizableProps = {
  /** Content before the separator. */
  first?: ReactNode;
  /** Content after the separator. */
  second?: ReactNode;
  /** Arrange panels in a row or column. */
  orientation?: "horizontal" | "vertical";
  /** Accessible name of the separator. */
  label?: string;
  /** Minimum percentage for the first panel. */
  min?: number;
  /** Maximum percentage for the first panel. */
  max?: number;
  /** Initial first-panel percentage. */
  defaultSize?: number;
  /** Optional localStorage key for the percentage. */
  storageKey?: string;
  /** Report changes as a percentage. */
  onSizeChange?: (percent: number) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Resizable({
  first = null,
  second = null,
  orientation = "horizontal",
  label = "Resize first panel",
  min = 15,
  max = 85,
  defaultSize = 45,
  storageKey = "",
  onSizeChange = () => {},
  className = "",
  style = {},
}: ResizableProps) {
  const reduced = useReducedMotion();
  const id = useId(),
    host = useRef<HTMLDivElement>(null),
    report = useRef(onSizeChange);
  const low = Math.max(0, Math.min(100, Math.round(min))),
    high = Math.min(100, Math.max(low, Math.round(max))),
    initial = Math.min(high, Math.max(low, Math.round(defaultSize)));
  useLayoutEffect(() => {
    report.current = onSizeChange;
  }, [onSizeChange]);
  useLayoutEffect(() => {
    const root = host.current!,
      grip = root.children[1] as HTMLElement,
      vertical = orientation === "vertical";
    let value = initial,
      restore = initial > low ? initial : (low + high) / 2;
    const clamp = (v: number) => Math.min(high, Math.max(low, Math.round(v)));
    function update(v: number, notify = true) {
      value = clamp(v);
      if (value > low) restore = value;
      root.style.setProperty("--split", String(value));
      grip.setAttribute("aria-valuenow", String(value));
      grip.setAttribute("aria-valuetext", value + "%");
      if (!notify) return;
      if (storageKey) {
        try {
          localStorage.setItem(storageKey, String(value));
        } catch {
          /* Storage may be blocked in embedded pages. */
        }
      }
      report.current(value);
    }
    if (storageKey) {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved !== null && Number.isFinite(Number(saved)))
          value = Number(saved);
      } catch {
        /* Use the initial value. */
      }
    }
    update(value, false);
    const toggle = () => update(value === low ? restore : low);
    const key = (e: KeyboardEvent) => {
      const step = e.shiftKey ? 10 : 1;
      if (e.key === "Enter") toggle();
      else if (e.key === "Home") update(low);
      else if (e.key === "End") update(high);
      else if (e.key === (vertical ? "ArrowDown" : "ArrowRight"))
        update(value + step);
      else if (e.key === (vertical ? "ArrowUp" : "ArrowLeft"))
        update(value - step);
      else return;
      e.preventDefault();
    };
    function start(e: PointerEvent) {
      if (e.button === 0) grip.setPointerCapture(e.pointerId);
    }
    function move(e: PointerEvent) {
      if (!grip.hasPointerCapture(e.pointerId)) return;
      const rect = root.getBoundingClientRect(),
        size = vertical ? rect.height : rect.width,
        offset = vertical ? e.clientY - rect.top : e.clientX - rect.left;
      if (size > 20) update((100 * (offset - 10)) / (size - 20));
    }
    grip.addEventListener("keydown", key);
    grip.addEventListener("dblclick", toggle);
    grip.addEventListener("pointerdown", start);
    grip.addEventListener("pointermove", move);
    return () => {
      grip.removeEventListener("keydown", key);
      grip.removeEventListener("dblclick", toggle);
      grip.removeEventListener("pointerdown", start);
      grip.removeEventListener("pointermove", move);
    };
  }, [low, high, initial, orientation, storageKey]);
  return (
    <>
      <style>{`.tx-resizable{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-resizable:focus-visible,.tx-resizable :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-resizable button{cursor:pointer}
 .tx-resizable{width:100%;height:184px;display:grid;grid-template-columns:minmax(0,calc((100% - 20px)*var(--split,45)/100)) 20px minmax(0,1fr);grid-template-rows:minmax(0,1fr)}.tx-resizable[data-axis=vertical]{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,calc((100% - 20px)*var(--split,45)/100)) 20px minmax(0,1fr)}.tx-resizable>div{min-width:0;overflow:auto;background:var(--tx-surface);border-radius:var(--tx-radius);padding:6px;overflow-wrap:anywhere}.tx-resizable>div:last-child{background:var(--tx-surface-2)}.tx-resizable>[role=separator]{display:grid;place-items:center;background:none;cursor:col-resize;touch-action:none;user-select:none;padding:0}.tx-resizable>[role=separator]:before{content:"";width:3px;height:24px;background:var(--tx-muted);border-radius:4px}.tx-resizable[data-axis=vertical]>[role=separator]{cursor:row-resize}.tx-resizable[data-axis=vertical]>[role=separator]:before{width:24px;height:3px}.tx-resizable>[role=separator]:hover:before{background:var(--tx-accent)}
 @media(prefers-reduced-motion:reduce){.tx-resizable,.tx-resizable *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-resizable,.tx-resizable[data-motion=off],[data-motion=off] .tx-resizable *,.tx-resizable[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-resizable " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        ref={host}
        data-axis={orientation}
      >
        <div id={id}>{first}</div>
        <div
          tabIndex={0}
          role="separator"
          aria-label={label}
          aria-controls={id}
          aria-valuemin={low}
          aria-valuemax={high}
          aria-valuenow={initial}
          aria-orientation={
            orientation === "vertical" ? "horizontal" : "vertical"
          }
        />
        <div>{second}</div>
      </div>
    </>
  );
}
export default Resizable;
