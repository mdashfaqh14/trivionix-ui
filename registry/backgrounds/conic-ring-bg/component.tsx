"use client";
import { type CSSProperties, useRef, useEffect } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import { observeEffect } from "@/registry/lib/effect-visibility";
export type ConicRingBgProps = {
  /** Layer opacity, clamped between zero and one. */
  intensity?: number;
  /** Motion multiplier. Use zero for a static composition. */
  speed?: number;
  /** Primary colour override. */
  accent?: string;
  /** Secondary colour override. */
  accent2?: string;
  /** Line or shadow colour override. */
  ink?: string;
  /** Additional layer classes. */
  className?: string;
  /** Inline styles and custom property overrides. */
  style?: CSSProperties;
};
/** Place inside a positioned container before its foreground content. */
export function ConicRingBg({
  intensity = 0.96,
  speed = 1,
  accent = "var(--tx-accent)",
  accent2 = "var(--tx-accent-2)",
  ink = "var(--tx-ink)",
  className = "",
  style = {},
}: ConicRingBgProps) {
  const reduced = useReducedMotion(),
    layer = useRef<HTMLDivElement>(null);

  useEffect(() => observeEffect(layer.current!, false), []);
  return (
    <>
      <style>{`.tx-conic-ring-bg{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:var(--art-strength);container-type:inline-size;isolation:isolate}
.tx-conic-ring-bg *{pointer-events:none;box-sizing:border-box}
.tx-conic-ring-bg>i{position:absolute;display:block}
.tx-conic-ring-bg{background:radial-gradient(ellipse at 76% 47%,color-mix(in srgb,var(--art-secondary) 22%,var(--tx-canvas)),transparent 50%)}
.tx-conic-ring-bg>i{left:75%;top:50%;translate:-50% -50%;width:clamp(230px,40cqi,510px);aspect-ratio:1;border-radius:50%;background:conic-gradient(from 42deg,transparent 10%,var(--art-secondary) 60%,var(--art-primary) 96%,transparent 96%);mask-image:radial-gradient(closest-side,transparent 85%,currentColor 85.6%);animation:tx-conic-ring-bg-turn var(--art-cycle) linear infinite}
.tx-conic-ring-bg>i:nth-child(2){scale:.79;background:conic-gradient(from 124deg,transparent 12%,var(--art-primary) 80%,var(--art-ink) 99%,transparent 99%);animation-duration:calc(var(--art-cycle) * 1.7);animation-direction:reverse}
.tx-conic-ring-bg>i:nth-child(3){scale:.6;background:conic-gradient(from -95deg,var(--art-secondary) 0 20%,transparent 20% 32%,var(--art-primary) 32% 66%,transparent 66%);animation-duration:calc(var(--art-cycle) * 2.1)}
.tx-conic-ring-bg>i:last-child{width:12px;background:var(--art-ink);mask-image:none;animation:none}
@keyframes tx-conic-ring-bg-turn{to{transform:rotate(1turn)}}
@container(max-width:620px){.tx-conic-ring-bg>i{top:19%;left:58%}.tx-conic-ring-bg>i:not(:last-child){width:216px}}
.tx-conic-ring-bg:not([data-running]) *{animation-play-state:paused!important;transition:none!important}
[data-motion=off] .tx-conic-ring-bg *,.tx-conic-ring-bg[data-motion=off] *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.tx-conic-ring-bg *{animation:none!important;transition:none!important}}
`}</style>
      <div
        data-effect=""
        ref={layer}
        className={"tx-conic-ring-bg " + className}
        aria-hidden="true"
        data-motion={reduced || speed <= 0 ? "off" : undefined}
        style={
          {
            "--art-primary": accent,
            "--art-secondary": accent2,
            "--art-ink": ink,
            "--art-strength": Math.min(1, Math.max(0, intensity)),
            "--art-cycle": Math.round(16000 / Math.max(0.05, speed)) + "ms",
            ...style,
          } as CSSProperties
        }
      >
        <i></i>
        <i></i>
        <i></i>
        <i></i>
      </div>
    </>
  );
}
export default ConicRingBg;
