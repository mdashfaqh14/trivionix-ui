"use client";
import {
  type CSSProperties,
  useRef,
  useLayoutEffect,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import Dialog from "../dialog/component";
const defaults = [0.5, 0.7, 0.95],
  noop = () => {};
export type DrawerProps = {
  /** Opener text. */
  trigger?: string;
  /** Accessible heading. */
  title?: string;
  /** Body of the drawer. */
  content?: ReactNode;
  /** Edge attached to the viewport. */
  side?: "left" | "right" | "top" | "bottom";
  /** Allowed sizes as fractions of the viewport. */
  snapPoints?: number[];
  /** Initial zero-based index into the sorted sizes. */
  defaultSnap?: number;
  /** Disable the opener. */
  disabled?: boolean;
  /** Grip label. */
  gripLabel?: string;
  /** Dismiss button label. */
  closeLabel?: string;
  /** Receive the new size fraction. */
  onSnapChange?: (fraction: number) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Drawer({
  trigger = "Open",
  title = "Drawer",
  content = null,
  side = "right",
  snapPoints = defaults,
  defaultSnap = 1,
  disabled = false,
  gripLabel = "Resize drawer",
  closeLabel = "Close",
  onSnapChange = noop,
  className = "",
  style = {},
}: DrawerProps) {
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!root.current) return;
    const grip = root.current.querySelector<HTMLElement>("[role=slider]")!,
      panel = root.current.querySelector("dialog")!;
    const horizontal = side === "left" || side === "right";
    const stops = [...new Set(snapPoints.filter((n) => n > 0 && n <= 1))].sort(
      (a, b) => a - b,
    );
    if (!stops.length) stops.push(1);
    let current = Math.min(
      stops.length - 1,
      Math.max(0, Math.floor(defaultSnap)),
    );
    const dimension = horizontal ? "width" : "height";
    const percent = (i: number) => Math.round(stops[i] * 100);
    grip.setAttribute(
      "aria-orientation",
      horizontal ? "horizontal" : "vertical",
    );
    grip.setAttribute("aria-valuemin", String(percent(0)));
    grip.setAttribute("aria-valuemax", String(percent(stops.length - 1)));
    function snap(i: number) {
      const previous = current;
      current = Math.max(0, Math.min(i, stops.length - 1));
      const value = percent(current);
      panel.style[dimension] = value + (horizontal ? "vw" : "dvh");
      grip.setAttribute("aria-valuenow", String(value));
      grip.querySelector("strong")!.textContent = value + "%";
      if (previous !== current) onSnapChange(stops[current]);
    }
    snap(current);
    function key(e: KeyboardEvent) {
      const direction = side === "left" || side === "bottom" ? 1 : -1;
      const index = (
        {
          ArrowRight: current + (horizontal ? direction : 1),
          ArrowLeft: current - (horizontal ? direction : 1),
          ArrowUp: current + (!horizontal ? direction : 1),
          ArrowDown: current - (!horizontal ? direction : 1),
          Home: 0,
          End: stops.length - 1,
        } as Record<string, number>
      )[e.key];
      if (index === undefined) return;
      e.preventDefault();
      snap(index);
    }
    let start = 0;
    const coord = (e: PointerEvent) => (horizontal ? e.clientX : e.clientY);
    const sign = side === "left" || side === "top" ? -1 : 1;
    function down(e: PointerEvent) {
      if (!e.isPrimary || e.button !== 0) return;
      start = coord(e);
      grip.setPointerCapture(e.pointerId);
    }
    function move(e: PointerEvent) {
      if (!grip.hasPointerCapture(e.pointerId) || reduced) return;
      const outward = Math.max(0, sign * (coord(e) - start));
      panel.style.transform =
        (horizontal ? "translateX(" : "translateY(") + sign * outward + "px)";
    }
    function reset() {
      panel.style.transform = "";
    }
    function up(e: PointerEvent) {
      if (!grip.hasPointerCapture(e.pointerId)) return;
      reset();
      const distance = sign * (coord(e) - start);
      if (distance >= 84) panel.close();
      else if (Math.abs(distance) > 16) snap(current - Math.sign(distance));
    }
    grip.addEventListener("keydown", key);
    grip.addEventListener("pointerdown", down);
    grip.addEventListener("pointermove", move);
    grip.addEventListener("pointerup", up);
    grip.addEventListener("lostpointercapture", reset);
    return () => {
      grip.removeEventListener("keydown", key);
      grip.removeEventListener("pointerdown", down);
      grip.removeEventListener("pointermove", move);
      grip.removeEventListener("pointerup", up);
      grip.removeEventListener("lostpointercapture", reset);
    };
  }, [side, snapPoints, defaultSnap, onSnapChange, reduced]);
  return (
    <>
      <style>{`.tx-drawer{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-drawer:focus-visible,.tx-drawer :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-drawer button{cursor:pointer}
 .tx-drawer .tx-dialog dialog{position:fixed;inset:auto;margin:0;max-height:100dvh;max-width:100vw;border-radius:0}.tx-drawer:is([data-side=left],[data-side=right]) dialog{top:0;height:100dvh}.tx-drawer:is([data-side=top],[data-side=bottom]) dialog{left:0;width:100vw}.tx-drawer[data-side=left] dialog{left:0}.tx-drawer[data-side=right] dialog{right:0}.tx-drawer[data-side=top] dialog{top:0}.tx-drawer[data-side=bottom] dialog{bottom:0}.tx-drawer [role=slider]{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:12px;margin-bottom:18px;user-select:none;touch-action:none;cursor:grab;border-radius:var(--tx-radius);background:var(--tx-surface-2);font-size:14px}.tx-drawer [role=slider]:active{cursor:grabbing}.tx-drawer [role=slider] strong{font-variant-numeric:tabular-nums}.tx-drawer [role=slider]:before{content:"";width:24px;height:7px;border-block:2px solid var(--tx-ink)}
 @media(prefers-reduced-motion:reduce){.tx-drawer,.tx-drawer *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-drawer,.tx-drawer[data-motion=off],[data-motion=off] .tx-drawer *,.tx-drawer[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-drawer " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        data-side={side}
        ref={root}
      >
        <Dialog
          trigger={trigger}
          title={title}
          closeLabel={closeLabel}
          disabled={disabled}
          content={
            <>
              <div
                role="slider"
                tabIndex={0}
                aria-label={gripLabel}
                aria-valuenow={0}
              >
                <span>{gripLabel}</span>
                <strong />
              </div>
              {content}
            </>
          }
        />
      </div>
    </>
  );
}
export default Drawer;
