"use client";
import { type CSSProperties, useState, Fragment, useRef } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type BreadcrumbProps = {
  /** Path starting at the parent root. */
  items?: { label: string; href: string }[];
  /** Visible entries before expansion, minimum two. */
  maxItems?: number;
  /** Navigation landmark name. */
  label?: string;
  /** Disclosure label while collapsed. */
  expandLabel?: string;
  /** Disclosure label while expanded. */
  collapseLabel?: string;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Breadcrumb({
  items = [],
  maxItems = 3,
  label = "Breadcrumb",
  expandLabel = "Show ancestors",
  collapseLabel = "Hide ancestors",
  className = "",
  style = {},
}: BreadcrumbProps) {
  const reduced = useReducedMotion();
  const [expanded, set] = useState(false),
    button = useRef<HTMLButtonElement>(null),
    cutoff = items.length - Math.max(2, Math.floor(maxItems)) + 1;
  if (!items.length) return null;
  return (
    <>
      <style>{`.tx-breadcrumb{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-breadcrumb:focus-visible,.tx-breadcrumb :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-breadcrumb button{cursor:pointer}
 .tx-breadcrumb{width:100%}.tx-breadcrumb ol{margin:0;padding:0;list-style:none;display:flex;flex-wrap:wrap;align-items:center;gap:8px}.tx-breadcrumb li:not([hidden]){display:flex;align-items:center;gap:8px;min-width:0;overflow-wrap:anywhere}.tx-breadcrumb li+li:before{content:"";width:6px;height:6px;border-top:1px solid var(--tx-muted);border-right:1px solid var(--tx-muted);transform:rotate(45deg);flex:none}.tx-breadcrumb a{color:var(--tx-muted);text-decoration:underline;text-underline-offset:4px}.tx-breadcrumb [aria-current]{font-weight:650}.tx-breadcrumb button{background:var(--tx-surface-2);border-radius:var(--tx-radius);padding:3px 9px}
 @media(prefers-reduced-motion:reduce){.tx-breadcrumb,.tx-breadcrumb *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-breadcrumb,.tx-breadcrumb[data-motion=off],[data-motion=off] .tx-breadcrumb *,.tx-breadcrumb[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <nav
        className={"tx-breadcrumb " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        aria-label={label}
        onKeyDown={(e) => {
          if (e.key === "Escape" && expanded) {
            e.preventDefault();
            set(false);
            button.current?.focus();
          }
        }}
      >
        <ol>
          {items.map(({ label, href }, i) => (
            <Fragment key={i}>
              {i === 1 && cutoff > 1 && (
                <li>
                  <button
                    ref={button}
                    type="button"
                    aria-expanded={expanded}
                    aria-label={expanded ? collapseLabel : expandLabel}
                    onClick={() => set(!expanded)}
                  >
                    …
                  </button>
                </li>
              )}
              <li hidden={!expanded && i > 0 && i < cutoff}>
                {i === items.length - 1 ? (
                  <span aria-current="page">{label}</span>
                ) : (
                  <a href={href}>{label}</a>
                )}
              </li>
            </Fragment>
          ))}
        </ol>
      </nav>
    </>
  );
}
export default Breadcrumb;
