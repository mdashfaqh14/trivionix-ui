"use client";
import { type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type TypographyProps = {
  /** Reading scale for the whole article. */
  size?: "standard" | "large";
  /** Semantic prose elements. */
  children?: ReactNode;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Typography({
  size = "standard",
  children = undefined,
  className = "",
  style = {},
}: TypographyProps) {
  const reduced = useReducedMotion();

  return (
    <>
      <style>{`.tx-typography{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-typography:focus-visible,.tx-typography :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-typography button{cursor:pointer}
 .tx-typography{width:60ch;line-height:1.65;overflow-wrap:anywhere;font-size:16px;font-weight:400}
.tx-typography[data-size=large]{font-size:19px}
.tx-typography :is(h2,h3,h4){margin:0;line-height:1.2;font-weight:680;letter-spacing:-.02em}
.tx-typography h2{font-size:1.65em}
.tx-typography h3{font-size:1.35em}
.tx-typography h4{font-size:1.1em}
.tx-typography strong{font-weight:680}
.tx-typography :is(p,blockquote,ul,ol){margin:0}
.tx-typography :is(ul,ol){padding-inline-start:1.25em}
.tx-typography ul{list-style:disc}
.tx-typography ol{list-style:decimal}
.tx-typography>*+*{margin-block-start:.85em!important}
.tx-typography blockquote{border-inline-start:3px solid var(--tx-accent);padding-inline-start:1em;color:var(--tx-muted);font-style:italic}
.tx-typography code{font:500 .9em var(--tx-font-mono);background:var(--tx-surface-2);padding:.1em .3em;border-radius:calc(var(--tx-radius)*.35)}
.tx-typography a{text-decoration:underline;text-underline-offset:3px}
 @media(prefers-reduced-motion:reduce){.tx-typography,.tx-typography *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-typography,.tx-typography[data-motion=off],[data-motion=off] .tx-typography *,.tx-typography[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <article
        className={"tx-typography " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        data-size={size}
      >
        {children ?? (
          <>
            <h2>Read the tide</h2>
            <p>
              Cross the flats before the <strong>second bell</strong>.
            </p>
            <blockquote>Mark the last dry stone.</blockquote>
            <ul>
              <li>Log the crossing.</li>
              <li>
                Use route <code>NW-04</code>.
              </li>
            </ul>
          </>
        )}
      </article>
    </>
  );
}
export default Typography;
