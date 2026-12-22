"use client";
import { type CSSProperties } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type SeparatorProps = {
  /** Choose the axis of the rule. */
  orientation?: "horizontal" | "vertical";
  /** Optional accessible name. */
  label?: string;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Separator({
  orientation = "horizontal",
  label = "",
  className = "",
  style = {},
}: SeparatorProps) {
  const reduced = useReducedMotion();

  return (
    <>
      <style>{`.tx-separator{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-separator:focus-visible,.tx-separator :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-separator button{cursor:pointer}
 .tx-separator{background:var(--tx-muted);flex:none}
.tx-separator[aria-orientation=horizontal]{width:100%;height:1px}
.tx-separator[aria-orientation=vertical]{width:1px;align-self:stretch;min-height:1em}
 @media(prefers-reduced-motion:reduce){.tx-separator,.tx-separator *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-separator,.tx-separator[data-motion=off],[data-motion=off] .tx-separator *,.tx-separator[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-separator " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        role="separator"
        aria-label={label || undefined}
        aria-orientation={orientation}
      />
    </>
  );
}
export default Separator;
