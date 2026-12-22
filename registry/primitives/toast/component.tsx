"use client";
import { type CSSProperties, useState, useRef } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type ToastProps = {
  /** Initial archived records. */
  initial?: string[];
  /** Archive a route and return its name. */
  create?: (sequence: number) => string;
  /** Restore a route. */
  onUndo?: (name: string) => void;
  /** Acknowledge a notification. */
  onDismiss?: (name: string) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Toast({
  initial = ["Lake loop", "Cliff path"],
  create = (n) => "Route " + n,
  onUndo = () => {},
  onDismiss = () => {},
  className = "",
  style = {},
}: ToastProps) {
  const reduced = useReducedMotion();
  const [stack, update] = useState(() =>
      initial.map((name, i) => ({ name, id: i + 1 })),
    ),
    [message, say] = useState(""),
    trigger = useRef<HTMLButtonElement>(null),
    serial = useRef(initial.length + 1),
    start = useRef(0);
  function remove(i: number, restore: boolean) {
    const { name, id } = stack[i];
    const items = trigger.current?.nextElementSibling?.children;
    (
      (items?.[i + 1] || items?.[i - 1])?.querySelector("button") ||
      trigger.current
    )?.focus();
    update(stack.filter((item) => item.id !== id));
    say(name + (restore ? " restored" : " dismissed"));
    if (restore) onUndo(name);
    else onDismiss(name);
  }
  return (
    <>
      <style>{`.tx-toast{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-toast:focus-visible,.tx-toast :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-toast button{cursor:pointer}
 .tx-toast button{font-weight:600;line-height:1.4;padding:7px 10px;border-radius:var(--tx-radius);background:var(--tx-surface-2);font-size:14px}.tx-toast button.primary{background:var(--tx-accent);color:var(--tx-accent-ink)}.tx-toast button:disabled{cursor:default;color:var(--tx-muted)}.tx-toast{width:100%}.tx-toast ol{margin:12px 0 0;padding:0;list-style:none;display:grid;gap:8px}.tx-toast li{display:flex;align-items:center;gap:6px;touch-action:pan-y;user-select:none;background:var(--tx-surface);border:1px solid var(--tx-line);border-radius:var(--tx-radius);padding:10px}.tx-toast li span{flex:1;overflow-wrap:anywhere}.tx-toast li button:last-child{font-size:20px;padding:3px 10px}.tx-toast [role=status]{font-size:14px;min-height:24px;margin-top:8px}
 @media(prefers-reduced-motion:reduce){.tx-toast,.tx-toast *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-toast,.tx-toast[data-motion=off],[data-motion=off] .tx-toast *,.tx-toast[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-toast " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <button
          ref={trigger}
          type="button"
          className="primary"
          onClick={() => {
            const id = serial.current++,
              name = create(id);
            update([...stack, { id, name }]);
            say(name + " archived");
          }}
        >
          Archive route
        </button>
        <ol aria-label="Notifications">
          {stack.map(({ id, name }, i) => (
            <li
              key={id}
              onPointerDown={(e) => {
                if (
                  !e.isPrimary ||
                  e.button !== 0 ||
                  (e.target as Element).closest("button")
                )
                  return;
                e.currentTarget.setPointerCapture(e.pointerId);
                start.current = e.clientX;
              }}
              onPointerUp={(e) => {
                if (
                  e.currentTarget.hasPointerCapture(e.pointerId) &&
                  Math.abs(e.clientX - start.current) >= 64
                )
                  remove(i, false);
              }}
            >
              <span>{name} archived</span>
              <button type="button" onClick={() => remove(i, true)}>
                Undo
              </button>
              <button
                type="button"
                aria-label={"Dismiss " + name}
                onClick={() => remove(i, false)}
              >
                ×
              </button>
            </li>
          ))}
        </ol>
        <div role="status" aria-atomic="true">
          {message}
        </div>
      </div>
    </>
  );
}
export default Toast;
