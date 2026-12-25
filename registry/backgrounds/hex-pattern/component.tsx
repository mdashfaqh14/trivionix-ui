"use client";
import { type CSSProperties, useRef, useEffect, useId } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import { observeEffect } from "@/registry/lib/effect-visibility";
export type HexPatternProps = {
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
export function HexPattern({
  intensity = 0.96,
  speed = 1,
  accent = "var(--tx-accent)",
  accent2 = "var(--tx-accent-2)",
  ink = "var(--tx-ink)",
  className = "",
  style = {},
}: HexPatternProps) {
  const reduced = useReducedMotion(),
    layer = useRef<HTMLDivElement>(null);
  const tile = useId();
  useEffect(() => observeEffect(layer.current!, false), []);
  return (
    <>
      <style>{`.tx-hex-pattern{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:var(--art-strength);container-type:inline-size;isolation:isolate}
.tx-hex-pattern *{pointer-events:none;box-sizing:border-box}
.tx-hex-pattern>i{position:absolute;display:block}
.tx-hex-pattern{background:radial-gradient(ellipse at 80% 36%,color-mix(in srgb,var(--art-secondary) 24%,var(--tx-canvas)),transparent 58%)}
.tx-hex-pattern>svg{display:block;mask-image:radial-gradient(ellipse at 78% 40%,currentColor 25%,transparent 74%)}
.tx-hex-pattern>i{width:clamp(96px,16cqi,210px);aspect-ratio:1.15;left:75%;top:50%;translate:-50% -50%;clip-path:polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%);background:conic-gradient(from 60deg,var(--art-primary) 0 33.33%,color-mix(in srgb,var(--art-primary) 65%,var(--art-ink)) 0 66.67%,color-mix(in srgb,var(--art-primary) 70%,var(--tx-canvas)) 0)}
.tx-hex-pattern>i:last-child{background:conic-gradient(from 60deg,transparent 0 66.67%,color-mix(in srgb,var(--tx-canvas) 62%,transparent) 0);animation:tx-hex-pattern-glint calc(var(--art-cycle) * .24) ease-in-out infinite alternate}
@keyframes tx-hex-pattern-glint{from{opacity:.15}to{opacity:.92}}
@container(max-width:620px){.tx-hex-pattern>i{top:17%;left:62%}.tx-hex-pattern>svg{mask-image:radial-gradient(ellipse at 60% 20%,currentColor 24%,transparent 68%)}}
.tx-hex-pattern:not([data-running]) *{animation-play-state:paused!important;transition:none!important}
[data-motion=off] .tx-hex-pattern *,.tx-hex-pattern[data-motion=off] *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.tx-hex-pattern *{animation:none!important;transition:none!important}}
`}</style>
      <div
        data-effect=""
        ref={layer}
        className={"tx-hex-pattern " + className}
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
        <svg width="100%" height="100%" aria-hidden="true">
          <defs>
            <pattern
              id={tile}
              patternUnits="userSpaceOnUse"
              width="84"
              height="48"
            >
              <path
                d="M0 24H14L28 0H56L70 24H84M14 24L28 48H56L70 24"
                fill="none"
                stroke="var(--art-ink)"
                strokeOpacity=".52"
              />
              <path
                d="M14 24L28 0H56L70 24L56 48H28Z"
                fill="var(--art-secondary)"
                fillOpacity=".16"
              />
              <path
                d="M14 24L28 0H56L70 24L42 30Z"
                fill="var(--art-secondary)"
                fillOpacity=".26"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={"url(#" + tile + ")"} />
        </svg>
        <i></i>
        <i></i>
      </div>
    </>
  );
}
export default HexPattern;
