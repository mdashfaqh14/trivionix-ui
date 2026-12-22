"use client";
import { type CSSProperties, useState } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type ToggleGroupProps = {
  /** Accessible group name. */
  label?: string;
  /** Distinct scale labels. */
  options?: string[];
  /** Initially selected index. */
  defaultIndex?: number;
  /** Prevent changes. */
  disabled?: boolean;
  /** Receive the selected label. */
  onValueChange?: (value: string) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function ToggleGroup({
  label = "Agenda view",
  options = ["Day", "Week", "Month"],
  defaultIndex = 0,
  disabled = false,
  onValueChange = () => {},
  className = "",
  style = {},
}: ToggleGroupProps) {
  const reduced = useReducedMotion();
  const [active, set] = useState(defaultIndex);
  function select(i: number) {
    set(i);
    onValueChange(options[i]);
  }
  return (
    <>
      <style>{`.tx-toggle-group{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-toggle-group:focus-visible,.tx-toggle-group :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-toggle-group button{cursor:pointer}
 .tx-toggle-group{display:flex;position:relative;width:18rem;background:var(--tx-surface-2);border-radius:var(--tx-radius);border:4px solid var(--tx-surface-2)}
.tx-toggle-group span{position:absolute;top:0;bottom:0;left:0;border-radius:calc(var(--tx-radius)*.8);background:var(--tx-ink);transition:transform var(--tx-dur) var(--tx-ease)}
.tx-toggle-group button{flex:1;position:relative;min-width:0;min-height:42px;overflow-wrap:anywhere;font-weight:600}
.tx-toggle-group button[aria-pressed=true]{color:var(--tx-surface)}
.tx-toggle-group button:disabled{cursor:not-allowed}
.tx-toggle-group button:focus-visible{outline-offset:3px}
 @media(prefers-reduced-motion:reduce){.tx-toggle-group,.tx-toggle-group *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-toggle-group,.tx-toggle-group[data-motion=off],[data-motion=off] .tx-toggle-group *,.tx-toggle-group[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-toggle-group " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        role="group"
        aria-label={label}
      >
        <span
          aria-hidden="true"
          style={{
            width: 100 / Math.max(1, options.length) + "%",
            transform: "translateX(" + active * 100 + "%)",
          }}
        />
        {options.map((item, i) => (
          <button
            type="button"
            key={item}
            disabled={disabled}
            aria-pressed={active === i}
            tabIndex={active === i ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={(e) => {
              const n = options.length;
              const j = (
                {
                  ArrowLeft: (i + n - 1) % n,
                  ArrowRight: (i + 1) % n,
                  Home: 0,
                  End: n - 1,
                } as Record<string, number>
              )[e.key];
              if (j !== undefined) {
                e.preventDefault();
                select(j);
                e.currentTarget.parentElement
                  ?.querySelectorAll("button")
                  [j]?.focus();
              }
            }}
          >
            {item}
          </button>
        ))}
      </div>
    </>
  );
}
export default ToggleGroup;
