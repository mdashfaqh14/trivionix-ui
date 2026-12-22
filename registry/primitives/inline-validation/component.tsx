"use client";
import { type CSSProperties, useId, useState } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type InlineValidationProps = {
  /** Visible field label. */
  label?: string;
  /** Initial field value. */
  defaultValue?: string;
  /** Return an error or null for a valid entry. */
  validate?: (value: string) => string | null;
  /** Guidance before the first edit. */
  hint?: string;
  /** Message when a value passes. */
  success?: string;
  /** Validate before the first interaction. */
  showInitially?: boolean;
  /** Exclude the input from interaction. */
  disabled?: boolean;
  /** Prevent editing but allow focus and selection. */
  readOnly?: boolean;
  /** Report each edit. */
  onValueChange?: (value: string) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function InlineValidation({
  label = "Value",
  defaultValue = "",
  validate = () => null,
  hint = "",
  success = "",
  showInitially = false,
  disabled = false,
  readOnly = false,
  onValueChange = () => {},
  className = "",
  style = {},
}: InlineValidationProps) {
  const reduced = useReducedMotion();
  const id = useId(),
    [value, set] = useState(defaultValue),
    [touched, touch] = useState(showInitially),
    error = touched ? validate(value) : null;
  return (
    <>
      <style>{`.tx-inline-validation{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-inline-validation:focus-visible,.tx-inline-validation :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-inline-validation button{cursor:pointer}
 .tx-inline-validation{display:grid;gap:7px;width:100%}.tx-inline-validation input{padding:10px 12px;min-width:0;width:100%;background:var(--tx-surface);border:1px solid var(--tx-muted);border-radius:var(--tx-radius)}.tx-inline-validation input[aria-invalid=true]{border-left:5px double var(--tx-ink)}.tx-inline-validation input:disabled{color:var(--tx-muted);cursor:default}.tx-inline-validation input[readonly]{border-style:dashed}.tx-inline-validation [role=status]{font-size:14px;color:var(--tx-muted);min-height:1.4em}.tx-inline-validation input[aria-invalid=true]+div{font-weight:600;color:var(--tx-ink)}
 @media(prefers-reduced-motion:reduce){.tx-inline-validation,.tx-inline-validation *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-inline-validation,.tx-inline-validation[data-motion=off],[data-motion=off] .tx-inline-validation *,.tx-inline-validation[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-inline-validation " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <label htmlFor={id}>{label}</label>
        <input
          type="text"
          value={value}
          disabled={disabled}
          readOnly={readOnly}
          aria-describedby={id + "-help"}
          aria-invalid={!!error}
          id={id}
          onBlur={() => {
            if (!readOnly) touch(true);
          }}
          onChange={(e) => {
            set(e.target.value);
            touch(true);
            onValueChange(e.target.value);
          }}
        />
        <div role="status" id={id + "-help"}>
          {touched ? error || success : hint}
        </div>
      </div>
    </>
  );
}
export default InlineValidation;
