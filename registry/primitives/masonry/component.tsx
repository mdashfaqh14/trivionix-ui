"use client";
import { type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type MasonryProps = {
  /** Tiles in reading order. */
  items?: ReactNode[];
  /** Number of lanes. */
  columns?: number;
  /** Space between tiles in pixels. */
  gap?: number;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Masonry({
  items = [],
  columns = 2,
  gap = 10,
  className = "",
  style = {},
}: MasonryProps) {
  const reduced = useReducedMotion();

  return (
    <>
      <style>{`.tx-masonry{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-masonry:focus-visible,.tx-masonry :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-masonry button{cursor:pointer}
 .tx-masonry{width:100%;margin:0;padding:0;list-style:none;column-count:var(--lanes);column-gap:var(--space)}.tx-masonry>li{min-width:0;break-inside:avoid;margin-bottom:var(--space);overflow-wrap:anywhere}.tx-masonry>li>a{display:block;color:inherit;background:var(--tx-surface-2);border-radius:var(--tx-radius);text-decoration:none}.tx-masonry>li>a:hover{text-decoration:underline}.tx-masonry svg{width:100%;display:block}.tx-masonry>li>a span{font-size:13px;display:block;padding:8px;background:var(--tx-surface);border-radius:0 0 var(--tx-radius) var(--tx-radius)}@supports(display:grid-lanes){.tx-masonry{display:grid-lanes;grid-template-columns:repeat(var(--lanes),minmax(0,1fr));gap:var(--space)}.tx-masonry>li{margin-bottom:0}}
 @media(prefers-reduced-motion:reduce){.tx-masonry,.tx-masonry *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-masonry,.tx-masonry[data-motion=off],[data-motion=off] .tx-masonry *,.tx-masonry[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <ul
        className={"tx-masonry " + className}
        style={
          {
            "--lanes": Math.max(1, Math.floor(columns)),
            "--space": Math.max(0, gap) + "px",
            ...style,
          } as CSSProperties
        }
        data-motion={reduced ? "off" : undefined}
      >
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </>
  );
}
export default Masonry;
