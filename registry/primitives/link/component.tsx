"use client";
import {
  type CSSProperties,
  type ReactNode,
  type MouseEventHandler,
} from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type LinkProps = {
  /** Visible link text. */
  label?: ReactNode;
  /** Link destination. */
  href?: string;
  /** Use an inline link, external link or navigation item. */
  variant?: "inline" | "external" | "nav";
  /** Mark the current page. */
  current?: boolean;
  /** Handle activation before navigation. */
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Link({
  label = null,
  href = "#",
  variant = "inline",
  current = false,
  onClick = () => {},
  className = "",
  style = {},
}: LinkProps) {
  const reduced = useReducedMotion();
  const external = variant === "external";
  return (
    <>
      <style>{`.tx-link{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-link:focus-visible,.tx-link :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-link button{cursor:pointer}
 .tx-link{text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}.tx-link:hover{text-decoration-thickness:2px}.tx-link svg{display:inline-block;vertical-align:middle}.tx-link small{font-size:12px;color:var(--tx-muted)}.tx-link[data-variant=nav]{display:inline-block;text-decoration:none;padding:8px 14px;border-radius:var(--tx-radius)}.tx-link[data-variant=nav]:hover{background:var(--tx-surface-2);text-decoration:underline}.tx-link[data-variant=nav][aria-current]{background:var(--tx-accent);color:var(--tx-accent-ink)}
 @media(prefers-reduced-motion:reduce){.tx-link,.tx-link *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-link,.tx-link[data-motion=off],[data-motion=off] .tx-link *,.tx-link[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <a
        className={"tx-link " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        href={href}
        data-variant={variant}
        aria-current={current ? "page" : undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={onClick}
      >
        {label}
        {external && (
          <>
            {" "}
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
            >
              <path d="M3 13 13 3H5M13 3V11" />
            </svg>{" "}
            <small>(opens in new tab)</small>
          </>
        )}
      </a>
    </>
  );
}
export default Link;
