"use client";
import { type CSSProperties, useState, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type InputProps = {
  /** Leading slot. */
  prefix?: ReactNode;
  /** Trailing slot. */
  suffix?: ReactNode;
  /** Accessible input label. */
  label?: string;
  /** Initial slug. */
  defaultValue?: string;
  /** Form field name. */
  name?: string;
  /** Receive edits and clears. */
  onValueChange?: (value: string) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Input({
  prefix = "notes/",
  suffix = ".md",
  label = "Note slug",
  defaultValue = "trail-log",
  name = "slug",
  onValueChange = () => {},
  className = "",
  style = {},
}: InputProps) {
  const reduced = useReducedMotion();
  const [value, set] = useState(defaultValue),
    field = useRef<HTMLInputElement>(null);
  function change(next: string) {
    set(next);
    onValueChange(next);
  }
  return (
    <>
      <style>{`.tx-input{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-input:focus-visible,.tx-input :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-input button{cursor:pointer}
 .tx-input{display:flex;align-items:center;padding:6px 7px 6px 14px;border-radius:var(--tx-radius);background:var(--tx-surface);border:1px solid var(--tx-muted);font:500 14px/1.5 var(--tx-font-mono)}
.tx-input:focus-within{outline:2px solid var(--tx-ink);outline-offset:3px}
.tx-input input{background:transparent;width:12ch;min-width:2ch;text-align:center;font-weight:700;color:var(--tx-ink)}
.tx-input input:focus-visible{outline:none}
.tx-input span{color:var(--tx-muted);overflow-wrap:anywhere;min-width:0}
.tx-input button{margin-inline-start:10px;background:var(--tx-surface-2);width:32px;height:32px;flex:none;font-size:20px;line-height:1;border-radius:calc(var(--tx-radius)*.7);transition:opacity var(--tx-dur-fast) var(--tx-ease)}
.tx-input button:disabled{opacity:0;cursor:default}
.tx-input button:hover{background:var(--tx-ink);color:var(--tx-surface)}
 @media(prefers-reduced-motion:reduce){.tx-input,.tx-input *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-input,.tx-input[data-motion=off],[data-motion=off] .tx-input *,.tx-input[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-input " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <span>{prefix}</span>
        <input
          ref={field}
          name={name}
          value={value}
          aria-label={label}
          onChange={(e) => change(e.target.value)}
        />
        <span>{suffix}</span>
        <button
          type="button"
          aria-label="Clear field"
          disabled={!value}
          onClick={() => {
            change("");
            field.current?.focus();
          }}
        >
          ×
        </button>
      </div>
    </>
  );
}
export default Input;
