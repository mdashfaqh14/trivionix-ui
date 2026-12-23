"use client";
import {
  type CSSProperties,
  useId,
  useState,
  useLayoutEffect,
  useRef,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import { floatPanel } from "@/registry/lib/floating";
export type PopoverProps = {
  /** Button text and dialog name. */
  trigger?: string;
  /** Nonmodal dialog content. */
  content?: ReactNode;
  /** Preferred edge. */
  placement?: "top" | "bottom" | "start" | "end";
  /** Position along the chosen edge. */
  align?: "start" | "center" | "end";
  /** Close control name. */
  closeLabel?: string;
  /** Disable the trigger. */
  disabled?: boolean;
  /** Report changes to panel visibility. */
  onOpenChange?: (open: boolean) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Popover({
  trigger = "Details",
  content = null,
  placement = "bottom",
  align = "start",
  closeLabel = "Close",
  disabled = false,
  onOpenChange = () => {},
  className = "",
  style = {},
}: PopoverProps) {
  const reduced = useReducedMotion();
  const id = useId(),
    [shown, toggle] = useState(false),
    open = shown && !disabled,
    button = useRef<HTMLButtonElement>(null),
    panel = useRef<HTMLDivElement>(null),
    root = useRef<HTMLDivElement>(null);
  function set(next: boolean) {
    toggle(next);
    onOpenChange(next);
  }
  useLayoutEffect(() => {
    if (!open || !button.current || !panel.current) return;
    const dispose = floatPanel(button.current, panel.current, {
      placement,
      align,
      width: 230,
    });
    panel.current
      .querySelector<HTMLElement>("a[href],button,input,textarea,select")
      ?.focus();
    return dispose;
  }, [open, placement, align]);
  useLayoutEffect(() => {
    if (!open) return;
    function outside(e: Event) {
      if (!root.current?.contains(e.target as Node)) {
        toggle(false);
        onOpenChange(false);
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open, onOpenChange]);
  return (
    <>
      <style>{`.tx-popover{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-popover:focus-visible,.tx-popover :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-popover button{cursor:pointer}
 .tx-popover button{background:var(--tx-surface-2);padding:9px 14px;border-radius:var(--tx-radius);overflow-wrap:anywhere}.tx-popover>button:after{content:"";display:inline-block;margin:0 1px 3px 12px;border:solid currentColor;border-width:0 1px 1px 0;width:7px;height:7px;transform:rotate(45deg)}.tx-popover>button[aria-expanded=true]:after{transform:rotate(225deg);margin-bottom:0}.tx-popover button:disabled{cursor:default;color:var(--tx-muted)}.tx-popover [role=dialog]{padding:16px;color:var(--tx-ink);background:var(--tx-surface);border:1px solid var(--tx-line);border-radius:var(--tx-radius);box-shadow:0 4px 20px var(--tx-glow);overflow-wrap:anywhere}.tx-popover [role=dialog]>button:last-child{margin:16px 0 0 auto;display:block}
 @media(prefers-reduced-motion:reduce){.tx-popover,.tx-popover *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-popover,.tx-popover[data-motion=off],[data-motion=off] .tx-popover *,.tx-popover[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-popover " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        ref={root}
        onKeyDown={(event) => {
          if (open && event.key === "Escape") {
            event.preventDefault();
            set(false);
            button.current?.focus();
          }
        }}
      >
        <button
          type="button"
          ref={button}
          aria-haspopup="dialog"
          aria-controls={id}
          aria-expanded={open}
          disabled={disabled}
          onClick={() => set(!open)}
        >
          {trigger}
        </button>
        <div
          ref={panel}
          role="dialog"
          hidden={!open}
          id={id}
          aria-label={trigger}
        >
          {content}
          <button
            type="button"
            onClick={() => {
              set(false);
              button.current?.focus();
            }}
          >
            {closeLabel}
          </button>
        </div>
      </div>
    </>
  );
}
export default Popover;
