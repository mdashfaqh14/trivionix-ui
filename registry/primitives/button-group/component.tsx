"use client";
import { type CSSProperties, useId, useState, useRef } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type ButtonGroupProps = {
  /** Unique labels in priority order. */
  actions?: string[];
  /** Accessible group name. */
  label?: string;
  /** Collapse secondary actions into a disclosure. */
  split?: boolean;
  /** Receive the activated label. */
  onAction?: (action: string) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function ButtonGroup({
  actions = ["Publish", "Schedule", "Save draft"],
  label = "Draft actions",
  split = true,
  onAction = () => {},
  className = "",
  style = {},
}: ButtonGroupProps) {
  const reduced = useReducedMotion();
  const id = useId(),
    trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false),
    [last, setLast] = useState("");
  function choose(action: string) {
    if (open) trigger.current?.focus();
    setOpen(false);
    setLast(action);
    onAction(action);
  }
  return (
    <>
      <style>{`.tx-button-group{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-button-group:focus-visible,.tx-button-group :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-button-group button{cursor:pointer}
 .tx-button-group{text-align:center;background:var(--tx-surface);border:1px solid var(--tx-line);border-radius:var(--tx-radius)}
.tx-button-group>div:not([hidden]){display:flex;flex-wrap:wrap}
.tx-button-group>div+div{flex-direction:column;border-top:1px solid var(--tx-line)}
.tx-button-group button{flex:auto;min-height:44px;padding:0 16px;overflow-wrap:anywhere}
.tx-button-group button:hover{background:var(--tx-surface-2)}
.tx-button-group>div:first-child button+button{border-inline-start:1px solid var(--tx-line)}
.tx-button-group>div:first-child button:first-child{background:var(--tx-accent);color:var(--tx-accent-ink);border-radius:var(--tx-radius) 0 0 var(--tx-radius);font-weight:650}
.tx-button-group span{display:block;line-height:1;font-size:20px;transition:transform var(--tx-dur-fast) var(--tx-ease)}
.tx-button-group [aria-expanded=true] span{transform:rotate(180deg)}
.tx-button-group output:not(:empty){display:block;font-size:13px;padding:8px;color:var(--tx-muted);border-top:1px solid var(--tx-line)}
 @media(prefers-reduced-motion:reduce){.tx-button-group,.tx-button-group *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-button-group,.tx-button-group[data-motion=off],[data-motion=off] .tx-button-group *,.tx-button-group[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-button-group " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        role="group"
        aria-label={label}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
        onKeyDown={(e) => {
          if (open && e.key === "Escape") {
            e.preventDefault();
            setOpen(false);
            trigger.current?.focus();
          }
        }}
      >
        <div>
          {(split ? actions.slice(0, 1) : actions).map((action) => (
            <button key={action} type="button" onClick={() => choose(action)}>
              {action}
            </button>
          ))}
          {split && actions.length > 1 && (
            <button
              type="button"
              aria-label="More actions"
              ref={trigger}
              aria-expanded={open}
              aria-controls={id}
              onClick={() => setOpen(!open)}
            >
              <span aria-hidden="true">⌄</span>
            </button>
          )}
        </div>
        <div id={id} hidden={!open || !split}>
          {actions.slice(1).map((action) => (
            <button key={action} type="button" onClick={() => choose(action)}>
              {action}
            </button>
          ))}
        </div>
        <output>{last && "Selected · " + last}</output>
      </div>
    </>
  );
}
export default ButtonGroup;
