"use client";
import { type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type AspectRatioProps = {
  /** Width divided by height. */
  ratio?: number;
  /** Media or linked content to frame. */
  children?: ReactNode;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function AspectRatio({
  ratio = 16 / 9,
  children = null,
  className = "",
  style = {},
}: AspectRatioProps) {
  const reduced = useReducedMotion();

  return (
    <>
      <style>{`.tx-aspect-ratio{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-aspect-ratio:focus-visible,.tx-aspect-ratio :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-aspect-ratio button{cursor:pointer}
 .tx-aspect-ratio{position:relative;width:100%;background:var(--tx-surface-2);border-radius:var(--tx-radius)}.tx-aspect-ratio>div{position:absolute;inset:0;overflow:hidden;border-radius:inherit}.tx-aspect-ratio>div>:is(a,img,video,iframe,svg),.tx-aspect-ratio>div>a>:is(img,video,svg){display:block;width:100%;height:100%;object-fit:cover}.tx-aspect-ratio>div>a:focus-visible{outline-offset:-5px}.tx-aspect-ratio:focus-within{outline:2px solid var(--tx-ink);outline-offset:3px}
 @media(prefers-reduced-motion:reduce){.tx-aspect-ratio,.tx-aspect-ratio *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-aspect-ratio,.tx-aspect-ratio[data-motion=off],[data-motion=off] .tx-aspect-ratio *,.tx-aspect-ratio[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-aspect-ratio " + className}
        style={{
          aspectRatio: Number.isFinite(ratio) && ratio > 0 ? ratio : 16 / 9,
          ...style,
        }}
        data-motion={reduced ? "off" : undefined}
      >
        <div>{children}</div>
      </div>
    </>
  );
}
export default AspectRatio;
