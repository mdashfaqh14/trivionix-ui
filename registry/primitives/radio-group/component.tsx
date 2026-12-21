"use client";
import { type CSSProperties, useId } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type RadioGroupProps = {
  /** Choose outlined cards or plain rows. */
  variant?: "card" | "plain";
  /** Distinct choices in keyboard order. */
  options?: string[];
  /** Visible group legend. */
  label?: string;
  /** Shared form name, generated if empty. */
  name?: string;
  /** Initial choice. */
  defaultValue?: string;
  /** Disable the group. */
  disabled?: boolean;
  /** Receive the chosen value. */
  onValueChange?: (value: string) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function RadioGroup({
  variant = "card",
  options = ["Brief", "Detailed", "Archive"],
  label = "Report format",
  name = "",
  defaultValue = options[0],
  disabled = false,
  onValueChange = () => {},
  className = "",
  style = {},
}: RadioGroupProps) {
  const reduced = useReducedMotion();
  const id = useId();
  return (
    <>
      <style>{`.tx-radio-group{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-radio-group:focus-visible,.tx-radio-group :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-radio-group button{cursor:pointer}
 .tx-radio-group{width:18rem;margin:0;padding:0;border:0}
.tx-radio-group legend{font-weight:650;padding:0;margin-bottom:10px}
.tx-radio-group label{display:flex;align-items:center;gap:12px;min-height:40px;cursor:pointer;overflow-wrap:anywhere}
.tx-radio-group[data-variant=card] label{padding:10px 14px;background:var(--tx-surface);border:1px solid var(--tx-line);border-radius:var(--tx-radius);margin-top:6px}
.tx-radio-group[data-variant=card] label:has(:checked){border-color:var(--tx-accent)}
.tx-radio-group input{appearance:none;width:18px;height:18px;border-radius:50%;border:1px solid var(--tx-muted);display:grid;place-items:center;flex:none;margin:0}
.tx-radio-group input:checked{border-color:var(--tx-accent)}
.tx-radio-group input::after{content:"";width:10px;height:10px;background:var(--tx-accent);border-radius:50%;transform:scale(0)}
.tx-radio-group input:checked::after{transform:scale(1)}
@media(prefers-reduced-motion:no-preference){.tx-radio-group:not([data-motion=off]):not([data-motion=off] *) input::after{transition:transform var(--tx-dur-fast) var(--tx-ease)}}
.tx-radio-group:disabled label{cursor:not-allowed;color:var(--tx-muted)}
 @media(prefers-reduced-motion:reduce){.tx-radio-group,.tx-radio-group *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-radio-group,.tx-radio-group[data-motion=off],[data-motion=off] .tx-radio-group *,.tx-radio-group[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <fieldset
        className={"tx-radio-group " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        disabled={disabled}
        data-variant={variant}
      >
        <legend>{label}</legend>
        {options.map((option) => (
          <label key={option}>
            <input
              type="radio"
              name={name || id}
              value={option}
              defaultChecked={defaultValue === option}
              onChange={() => onValueChange(option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </fieldset>
    </>
  );
}
export default RadioGroup;
