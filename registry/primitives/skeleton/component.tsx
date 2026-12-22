"use client";
import { type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type SkeletonProps = {
  /** Space reserved while loading. */
  variant?: "text" | "profile" | "tile";
  /** Show placeholders until content is available. */
  loading?: boolean;
  /** Announcement while waiting. */
  pendingLabel?: string;
  /** Completion announcement. */
  readyLabel?: string;
  /** Loaded content. */
  children?: ReactNode;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Skeleton({
  variant = "text",
  loading = true,
  pendingLabel = "Loading survey…",
  readyLabel = "Survey ready",
  children = "Bay survey · 12 sites",
  className = "",
  style = {},
}: SkeletonProps) {
  const reduced = useReducedMotion();

  return (
    <>
      <style>{`.tx-skeleton{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-skeleton:focus-visible,.tx-skeleton :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-skeleton button{cursor:pointer}
 .tx-skeleton{width:100%}.tx-skeleton [aria-busy]{display:grid;align-items:center;min-height:84px;background:var(--tx-surface);padding:14px;border-radius:var(--tx-radius)}.tx-skeleton .bones:not([hidden]){display:grid;gap:9px;align-items:center}.tx-skeleton i{height:10px;border-radius:var(--tx-radius);background:var(--tx-muted);opacity:.32;animation:tx-skeleton-pulse calc(3 * var(--tx-dur-slow)) ease-in-out infinite alternate}.tx-skeleton i:last-child{width:62%}.tx-skeleton i:nth-child(2){width:88%}.tx-skeleton[data-shape=profile] .bones{grid-template-columns:44px 1fr}.tx-skeleton[data-shape=profile] i:first-child{height:44px;border-radius:50%;grid-row:span 2}.tx-skeleton[data-shape=tile] [aria-busy]{min-height:166px}.tx-skeleton[data-shape=tile] i:first-child{height:96px}.tx-skeleton [role=status]{color:var(--tx-muted);font-size:14px;margin-top:8px}.tx-skeleton+[data-preview]{cursor:pointer;color:var(--tx-ink);font:14px/1.4 var(--tx-font-display);text-decoration:underline;text-underline-offset:4px}.tx-skeleton+[data-preview]:focus-visible{outline:2px solid var(--tx-ink);outline-offset:4px}@keyframes tx-skeleton-pulse{to{opacity:.15}}
 @media(prefers-reduced-motion:reduce){.tx-skeleton,.tx-skeleton *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-skeleton,.tx-skeleton[data-motion=off],[data-motion=off] .tx-skeleton *,.tx-skeleton[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-skeleton " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        data-shape={variant}
      >
        <div aria-busy={loading}>
          {loading ? (
            <div className="bones" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
          ) : (
            <div className="content">{children}</div>
          )}
        </div>
        <div role="status">{loading ? pendingLabel : readyLabel}</div>
      </div>
    </>
  );
}
export default Skeleton;
