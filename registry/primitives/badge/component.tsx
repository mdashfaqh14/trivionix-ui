"use client";
import { type CSSProperties, useState, useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type BadgeProps = {
  /** Status or filter text. */
  label?: string;
  /** Choose an accent or neutral indicator. */
  tone?: "accent" | "neutral";
  /** Enable removal and undo. */
  removable?: boolean;
  /** Lock the removal action. */
  disabled?: boolean;
  /** Receive removal and restoration. */
  onPresenceChange?: (present: boolean) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Badge({
  label = "Field review",
  tone = "accent",
  removable = false,
  disabled = false,
  onPresenceChange = () => {},
  className = "",
  style = {},
}: BadgeProps) {
  const reduced = useReducedMotion();
  const [present, set] = useState(true),
    remove = useRef<HTMLButtonElement>(null),
    undo = useRef<HTMLButtonElement>(null),
    changed = useRef(false);
  function change(next: boolean) {
    changed.current = true;
    set(next);
    onPresenceChange(next);
  }
  useLayoutEffect(() => {
    if (changed.current) (present ? remove : undo).current?.focus();
  }, [present]);
  return (
    <>
      <style>{`.tx-badge{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-badge:focus-visible,.tx-badge :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-badge button{cursor:pointer}
 .tx-badge{font-size:14px;overflow-wrap:anywhere}
.tx-badge>span:not([hidden]){display:inline-flex;align-items:center;gap:8px;border-radius:calc(var(--tx-radius)*2);padding:5px 12px;min-height:34px;background:var(--tx-surface);border:1px solid var(--tx-line)}
.tx-badge>span::before{content:"";border-radius:50%;width:8px;height:8px;flex:none;background:var(--tx-muted)}
.tx-badge[data-tone=accent]>span::before{background:var(--tx-accent)}
.tx-badge[data-tone=accent]>span{background:color-mix(in srgb,var(--tx-accent) 8%,var(--tx-surface))}
.tx-badge span button{width:30px;height:30px;border-radius:50%;font-size:20px;line-height:1;transition:transform var(--tx-dur-fast) var(--tx-ease)}
.tx-badge span button:hover{background:var(--tx-surface-2)}
.tx-badge span button:active{transform:scale(.85)}
.tx-badge span button:disabled{color:var(--tx-muted);cursor:not-allowed}
.tx-badge>button{padding:10px;text-decoration:underline;text-underline-offset:3px}
 @media(prefers-reduced-motion:reduce){.tx-badge,.tx-badge *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-badge,.tx-badge[data-motion=off],[data-motion=off] .tx-badge *,.tx-badge[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-badge " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        data-tone={tone}
      >
        <span hidden={!present}>
          {label}
          {removable && (
            <button
              ref={remove}
              type="button"
              aria-label={"Remove " + label}
              disabled={disabled}
              onClick={() => change(false)}
            >
              ×
            </button>
          )}
        </span>
        {removable && (
          <button
            ref={undo}
            type="button"
            hidden={present}
            onClick={() => change(true)}
          >
            Undo removal
          </button>
        )}
      </div>
    </>
  );
}
export default Badge;
