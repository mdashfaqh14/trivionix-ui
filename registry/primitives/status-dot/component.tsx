"use client";
import { type CSSProperties } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type StatusDotProps = {
  /** Visible status. Defaults to the status name. */
  label?: string;
  /** Indicator shape. */
  status?: "online" | "away" | "busy" | "offline";
  /** Diameter of the status symbol. */
  size?: "sm" | "md";
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function StatusDot({
  label = "",
  status = "offline",
  size = "md",
  className = "",
  style = {},
}: StatusDotProps) {
  const reduced = useReducedMotion();

  return (
    <>
      <style>{`.tx-status-dot{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-status-dot:focus-visible,.tx-status-dot :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-status-dot button{cursor:pointer}
 .tx-status-dot{display:inline-flex;align-items:center;gap:9px;overflow-wrap:anywhere}.tx-status-dot i{flex:none;display:grid;place-items:center;background:var(--tx-accent);width:14px;height:14px;border-radius:50%}.tx-status-dot[data-size=sm] i{width:10px;height:10px}.tx-status-dot[data-status=offline] i{background:none;border:2px solid var(--tx-muted)}.tx-status-dot[data-status=busy] i{border-radius:3px}.tx-status-dot[data-status=busy] i:before{content:"";width:60%;height:2px;background:var(--tx-accent-ink)}.tx-status-dot[data-status=away] i{background:none;border:2px solid var(--tx-ink);border-right-color:transparent;transform:rotate(-35deg)}
 @media(prefers-reduced-motion:reduce){.tx-status-dot,.tx-status-dot *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-status-dot,.tx-status-dot[data-motion=off],[data-motion=off] .tx-status-dot *,.tx-status-dot[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <span
        className={"tx-status-dot " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        role="status"
        data-status={status}
        data-size={size}
      >
        <i aria-hidden="true" />
        <span>{label || status}</span>
      </span>
    </>
  );
}
export default StatusDot;
