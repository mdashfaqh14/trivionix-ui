"use client";
import { type CSSProperties, useRef, useEffect } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import { observeEffect } from "@/registry/lib/effect-visibility";
export type SpotlightFollowProps = {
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
export function SpotlightFollow({
  intensity = 0.96,
  speed = 1,
  accent = "var(--tx-accent)",
  accent2 = "var(--tx-accent-2)",
  ink = "var(--tx-ink)",
  className = "",
  style = {},
}: SpotlightFollowProps) {
  const reduced = useReducedMotion(),
    layer = useRef<HTMLDivElement>(null);

  useEffect(() => observeEffect(layer.current!, true), []);
  return (
    <>
      <style>{`.tx-spotlight-follow{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:var(--art-strength);container-type:inline-size;isolation:isolate}
.tx-spotlight-follow *{pointer-events:none;box-sizing:border-box}
.tx-spotlight-follow>i{position:absolute;display:block}
.tx-spotlight-follow{background:radial-gradient(ellipse at 80% 45%,color-mix(in srgb,var(--art-secondary) 28%,var(--tx-canvas)),var(--tx-canvas) 60%)}
.tx-spotlight-follow>i:first-child{inset:0;background:radial-gradient(circle,color-mix(in srgb,var(--art-ink) 33%,transparent) 1px,transparent 1.6px) center/17px 17px;mask-image:linear-gradient(135deg,transparent 22%,currentColor 68%)}
.tx-spotlight-follow>i:last-child{top:0;left:0;width:clamp(280px,42cqi,680px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,var(--art-primary) 0 1%,color-mix(in srgb,var(--art-primary) 70%,var(--tx-canvas)) 8%,color-mix(in srgb,var(--art-secondary) 76%,transparent) 38%,transparent 69%);transform:translate(calc(var(--spot-x,75cqi) - 50%),calc(var(--spot-y,clamp(205px,20cqi,290px)) - 50%));transition:transform calc(var(--art-cycle) * .014) var(--tx-ease);will-change:transform}
.tx-spotlight-follow>i:last-child:after{position:absolute;content:"";inset:0;border-radius:inherit;background:repeating-linear-gradient(36deg,var(--art-ink) 0 1px,transparent 1px 7px);mask-image:radial-gradient(circle,transparent 15%,currentColor 16% 32%,transparent 50%);opacity:.55}
@container(max-width:620px){.tx-spotlight-follow>i:last-child{transform:translate(calc(var(--spot-x,58cqi) - 50%),calc(var(--spot-y,90px) - 50%))}}
.tx-spotlight-follow:not([data-running]) *{animation-play-state:paused!important;transition:none!important}
[data-motion=off] .tx-spotlight-follow *,.tx-spotlight-follow[data-motion=off] *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.tx-spotlight-follow *{animation:none!important;transition:none!important}}
`}</style>
      <div
        data-effect=""
        ref={layer}
        className={"tx-spotlight-follow " + className}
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
      </div>
    </>
  );
}
export default SpotlightFollow;
