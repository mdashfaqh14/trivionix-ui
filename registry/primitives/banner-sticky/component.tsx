"use client";
import { type CSSProperties, type ReactNode, useState } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type BannerStickyProps = {
  /** Content announced in the notice. */
  message?: ReactNode;
  /** Sticky edge. Place bottom notices after the scrolling content. */
  position?: "top" | "bottom";
  /** Show the dismissal control. */
  dismissible?: boolean;
  /** Name of the dismissal button. */
  dismissLabel?: string;
  /** Notify the parent after dismissal. */
  onDismiss?: () => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function BannerSticky({
  message = null,
  position = "top",
  dismissible = true,
  dismissLabel = "Dismiss",
  onDismiss = () => {},
  className = "",
  style = {},
}: BannerStickyProps) {
  const reduced = useReducedMotion();
  const [closed, close] = useState(false);
  return (
    <>
      <style>{`.tx-banner-sticky{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-banner-sticky:focus-visible,.tx-banner-sticky :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-banner-sticky button{cursor:pointer}
 .tx-banner-sticky{position:sticky;z-index:1;padding:12px;background:var(--tx-ink);color:var(--tx-canvas);border-radius:var(--tx-radius);overflow-wrap:anywhere}.tx-banner-sticky:not([hidden]){display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}.tx-banner-sticky[data-position=top]{top:0}.tx-banner-sticky[data-position=bottom]{bottom:0}.tx-banner-sticky button{font:inherit;text-decoration:underline;text-underline-offset:4px}.tx-banner-sticky button:focus-visible{outline-color:var(--tx-canvas)}
 @media(prefers-reduced-motion:reduce){.tx-banner-sticky,.tx-banner-sticky *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-banner-sticky,.tx-banner-sticky[data-motion=off],[data-motion=off] .tx-banner-sticky *,.tx-banner-sticky[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <aside
        className={"tx-banner-sticky " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        data-position={position}
        hidden={closed}
      >
        <div role="status">{message}</div>
        {dismissible && (
          <button
            type="button"
            onClick={() => {
              close(true);
              onDismiss();
            }}
          >
            {dismissLabel}
          </button>
        )}
      </aside>
    </>
  );
}
export default BannerSticky;
