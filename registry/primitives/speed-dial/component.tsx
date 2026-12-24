"use client";
import { type CSSProperties, useRef, useLayoutEffect, useId } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import { floatPanel } from "@/registry/lib/floating";
export type SpeedDialProps = {
  /** Action identifiers and visible labels. */
  actions?: { id: string; label: string; disabled?: boolean }[];
  /** Accessible name for the trigger and actions. */
  label?: string;
  /** Preferred direction for the floating group. */
  placement?: "top" | "bottom";
  /** Disable the trigger. */
  disabled?: boolean;
  /** Receive the chosen action identifier. */
  onAction?: (id: string) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function SpeedDial({
  actions = [],
  label = "Actions",
  placement = "top",
  disabled = false,
  onAction = () => {},
  className = "",
  style = {},
}: SpeedDialProps) {
  const reduced = useReducedMotion();
  const id = useId(),
    host = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const root = host.current!;
    const trigger = root.querySelector("button")!;
    const panel = trigger.nextElementSibling as HTMLElement;
    const buttons = Array.from(
      panel.querySelectorAll<HTMLButtonElement>("button:not(:disabled)"),
    );
    let dispose: (() => void) | undefined;
    function close(restore = false) {
      dispose?.();
      dispose = undefined;
      panel.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      if (restore) trigger.focus();
    }
    function open() {
      if (!panel.hidden || trigger.disabled) return;
      panel.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      dispose = floatPanel(trigger, panel, {
        placement,
        align: "end",
        width: 164,
      });
    }
    function toggle() {
      if (panel.hidden) open();
      else close();
    }
    function key(e: KeyboardEvent) {
      if (e.key === "Escape" && !panel.hidden) {
        e.preventDefault();
        close(true);
        return;
      }
      if (!buttons.length) return;
      const i = buttons.indexOf(e.target as HTMLButtonElement);
      const target = (
        {
          ArrowDown: (i + 1) % buttons.length,
          ArrowUp: i <= 0 ? buttons.length - 1 : i - 1,
          Home: 0,
          End: buttons.length - 1,
        } as Record<string, number>
      )[e.key];
      if (target !== undefined) {
        e.preventDefault();
        open();
        buttons[target].focus();
      }
    }
    function outside(e: Event) {
      if (!root.contains(e.target as Node)) close();
    }
    function pick(e: MouseEvent) {
      if ((e.target as Element).closest("button")) close(true);
    }
    trigger.addEventListener("click", toggle);
    panel.addEventListener("click", pick);
    root.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      close();
      trigger.removeEventListener("click", toggle);
      panel.removeEventListener("click", pick);
      root.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [placement, actions, disabled]);
  return (
    <>
      <style>{`.tx-speed-dial{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-speed-dial:focus-visible,.tx-speed-dial :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-speed-dial button{cursor:pointer}
 .tx-speed-dial{display:inline-flex}.tx-speed-dial>button{width:48px;height:48px;display:grid;place-items:center;background:var(--tx-accent);color:var(--tx-accent-ink);border-radius:50%;font-size:28px}.tx-speed-dial>button[aria-expanded=true] span{transform:rotate(45deg)}.tx-speed-dial [role=group]{border:1px solid var(--tx-line);border-radius:var(--tx-radius);padding:6px;background:var(--tx-surface);color:var(--tx-ink)}.tx-speed-dial [role=group] button{width:100%;display:block;text-align:start;padding:9px 12px;overflow-wrap:anywhere;border-radius:var(--tx-radius)}.tx-speed-dial [role=group] button:is(:hover,:focus-visible){background:var(--tx-surface-2)}.tx-speed-dial button:disabled{cursor:default;background:var(--tx-surface-2);color:var(--tx-muted)}
 @media(prefers-reduced-motion:reduce){.tx-speed-dial,.tx-speed-dial *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-speed-dial,.tx-speed-dial[data-motion=off],[data-motion=off] .tx-speed-dial *,.tx-speed-dial[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-speed-dial " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        ref={host}
        data-side={placement}
      >
        <button
          type="button"
          aria-label={label}
          aria-controls={id}
          aria-expanded="false"
          disabled={disabled || !actions.length}
        >
          <span aria-hidden="true">+</span>
        </button>
        <div id={id} role="group" aria-label={label} hidden>
          {actions.map((action) => (
            <button
              type="button"
              key={action.id}
              disabled={action.disabled}
              onClick={() => onAction(action.id)}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
export default SpeedDial;
