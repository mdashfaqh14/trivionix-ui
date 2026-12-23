"use client";
import { type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import Spinner from "../spinner/component";
export type LoadingOverlayProps = {
  /** Whether the content is blocked. */
  loading?: boolean;
  /** Announcement during work. */
  label?: string;
  /** Content to display behind the overlay. */
  children?: ReactNode;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function LoadingOverlay({
  loading = true,
  label = "Loading",
  children = null,
  className = "",
  style = {},
}: LoadingOverlayProps) {
  const reduced = useReducedMotion();

  return (
    <>
      <style>{`.tx-loading-overlay{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-loading-overlay:focus-visible,.tx-loading-overlay :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-loading-overlay button{cursor:pointer}
 .tx-loading-overlay{width:100%;position:relative;isolation:isolate}.tx-loading-overlay>[aria-busy]{min-height:110px;display:grid;place-items:center;border:1px solid var(--tx-line);border-radius:var(--tx-radius)}.tx-loading-overlay .veil:not([hidden]){position:absolute;inset:0;display:grid;place-items:center;background:var(--tx-surface);padding:10px;border-radius:var(--tx-radius);overflow:auto;overflow-wrap:anywhere}
 @media(prefers-reduced-motion:reduce){.tx-loading-overlay,.tx-loading-overlay *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-loading-overlay,.tx-loading-overlay[data-motion=off],[data-motion=off] .tx-loading-overlay *,.tx-loading-overlay[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-loading-overlay " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <div aria-busy={loading} aria-hidden={loading} inert={loading}>
          {children}
        </div>
        {loading && (
          <div className="veil">
            <Spinner label={label} size="sm" />
          </div>
        )}
      </div>
    </>
  );
}
export default LoadingOverlay;
