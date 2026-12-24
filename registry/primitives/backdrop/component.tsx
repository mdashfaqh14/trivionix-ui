"use client";
import { type CSSProperties } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type BackdropProps = {
  /** Dim alone or add a soft blur. */
  variant?: "dim" | "blur";
  /** Opacity of the shade from zero to one. */
  intensity?: number;
  /** Blur radius in pixels for the blur variant. */
  blur?: number;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Backdrop({
  variant = "dim",
  intensity = 0.44,
  blur = 6,
  className = "",
  style = {},
}: BackdropProps) {
  const reduced = useReducedMotion();

  return (
    <>
      <style>{`.tx-backdrop{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-backdrop:focus-visible,.tx-backdrop :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-backdrop button{cursor:pointer}
 .tx-backdrop{position:absolute;inset:0;border-radius:inherit;background:color-mix(in srgb,var(--backdrop-shade,var(--tx-ink)) calc(var(--backdrop-intensity,.44)*100%),transparent)}[data-theme=dark] .tx-backdrop{--backdrop-shade:var(--tx-canvas)}.tx-backdrop[data-variant=blur]{backdrop-filter:blur(var(--backdrop-blur,6px))}
 @media(prefers-reduced-motion:reduce){.tx-backdrop,.tx-backdrop *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-backdrop,.tx-backdrop[data-motion=off],[data-motion=off] .tx-backdrop *,.tx-backdrop[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-backdrop " + className}
        style={
          {
            "--backdrop-intensity": Math.min(1, Math.max(0, intensity)),
            "--backdrop-blur": Math.max(0, blur) + "px",
            ...style,
          } as CSSProperties
        }
        data-motion={reduced ? "off" : undefined}
        data-variant={variant}
        aria-hidden="true"
      />
    </>
  );
}
export default Backdrop;
