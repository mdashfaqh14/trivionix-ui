"use client";
import { type CSSProperties, useState } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type StepperProps = {
  /** Stages with optional errors, disabled controls or explicit completion. */
  steps?: {
    label: string;
    error?: string;
    disabled?: boolean;
    completed?: boolean;
  }[];
  /** Accessible list name. */
  label?: string;
  /** Link steps across or down. */
  orientation?: "horizontal" | "vertical";
  /** Controlled zero-based current index. */
  step?: number | undefined;
  /** Initial zero-based current index. */
  defaultStep?: number;
  /** Report the chosen index. */
  onStepChange?: (step: number) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Stepper({
  steps = [],
  label = "Progress",
  orientation = "horizontal",
  step = undefined,
  defaultStep = 0,
  onStepChange = () => {},
  className = "",
  style = {},
}: StepperProps) {
  const reduced = useReducedMotion();
  const [index, set] = useState(defaultStep),
    current = Math.max(0, Math.min(steps.length - 1, step ?? index));
  if (!steps.length) return null;
  return (
    <>
      <style>{`.tx-stepper{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-stepper:focus-visible,.tx-stepper :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-stepper button{cursor:pointer}
 .tx-stepper{margin:0;padding:0;list-style:none;display:flex;gap:8px;width:100%}.tx-stepper li{flex:1;min-width:0;position:relative}.tx-stepper button{width:100%;display:grid;gap:5px;justify-items:center;overflow-wrap:anywhere}.tx-stepper i{display:grid;place-items:center;width:28px;height:28px;font-style:normal;font-variant-numeric:tabular-nums;border:1px solid var(--tx-muted);border-radius:50%}.tx-stepper small{font-size:12px;text-transform:capitalize;color:var(--tx-muted)}.tx-stepper [data-state=completed] i{background:var(--tx-surface-2)}.tx-stepper [aria-current] i{background:var(--tx-accent);color:var(--tx-accent-ink);border-color:transparent}.tx-stepper [data-state=error] small{color:var(--tx-ink);text-decoration:underline;text-underline-offset:3px}.tx-stepper button:disabled{color:var(--tx-muted);cursor:default}.tx-stepper li+li:before{content:"";position:absolute;top:14px;left:calc(-50% + 10px);width:calc(100% - 28px);height:1px;background:var(--tx-muted);pointer-events:none}.tx-stepper[data-orientation=vertical]{flex-direction:column;gap:18px}.tx-stepper[data-orientation=vertical] button{grid-template-columns:28px minmax(0,1fr);column-gap:12px;justify-items:start;text-align:start}.tx-stepper[data-orientation=vertical] i{grid-row:span 2;align-self:center}.tx-stepper[data-orientation=vertical] li+li:before{width:1px;height:20px;left:14px;top:-19px}
 @media(prefers-reduced-motion:reduce){.tx-stepper,.tx-stepper *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-stepper,.tx-stepper[data-motion=off],[data-motion=off] .tx-stepper *,.tx-stepper[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <ol
        className={"tx-stepper " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        data-orientation={orientation}
        aria-label={label}
      >
        {steps.map(({ label, error, disabled, completed }, i) => {
          const status = error
            ? "error"
            : i === current
              ? "current"
              : (completed ?? i < current)
                ? "completed"
                : "upcoming";
          return (
            <li key={i} data-state={status}>
              <button
                type="button"
                disabled={disabled}
                aria-current={i === current ? "step" : undefined}
                onClick={() => {
                  if (step === undefined) set(i);
                  onStepChange(i);
                }}
              >
                <i aria-hidden="true">
                  {error || status === "completed" ? (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path
                        d={
                          error
                            ? "M12 3 22 21H2ZM12 10v4m0 3v.1"
                            : "M5 12l5 5L20 6"
                        }
                      />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </i>
                <span>{label}</span>
                <small>{error || status}</small>
              </button>
            </li>
          );
        })}
      </ol>
    </>
  );
}
export default Stepper;
