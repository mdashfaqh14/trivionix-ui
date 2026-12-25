"use client";
import { type CSSProperties, useRef, useEffect } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import { observeEffect } from "@/registry/lib/effect-visibility";
export type StripedPatternProps = {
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
export function StripedPattern({
  intensity = 0.96,
  speed = 1,
  accent = "var(--tx-accent)",
  accent2 = "var(--tx-accent-2)",
  ink = "var(--tx-ink)",
  className = "",
  style = {},
}: StripedPatternProps) {
  const reduced = useReducedMotion(),
    layer = useRef<HTMLDivElement>(null);

  useEffect(() => observeEffect(layer.current!, false), []);
  return (
    <>
      <style>{`.tx-striped-pattern{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:var(--art-strength);container-type:inline-size;isolation:isolate}
.tx-striped-pattern *{pointer-events:none;box-sizing:border-box}
.tx-striped-pattern>i{position:absolute;display:block}
.tx-striped-pattern{background:linear-gradient(120deg,var(--tx-canvas) 25%,color-mix(in srgb,var(--art-secondary) 25%,var(--tx-canvas)))}
.tx-striped-pattern>i{inset:0;mask-image:linear-gradient(103deg,transparent 24%,currentColor 73%,transparent 115%)}
.tx-striped-pattern>i:first-child{background:repeating-linear-gradient(122deg,var(--art-primary) 0 11px,transparent 11px 24px);clip-path:polygon(35% 0,100% 0,100% 44%,68% 66%,32% 84%)}
.tx-striped-pattern>i:nth-child(2){background:repeating-linear-gradient(48deg,color-mix(in srgb,var(--art-secondary) 72%,var(--art-ink)) 0 10px,transparent 10px 24px);clip-path:polygon(32% 84%,68% 66%,100% 44%,100% 100%,30% 100%)}
.tx-striped-pattern>i:last-child{inset:auto auto 31% 70%;width:11%;height:3px;transform:rotate(-16deg);background:var(--art-ink);animation:tx-striped-pattern-trace calc(var(--art-cycle) * .42) ease-in-out infinite alternate}
@keyframes tx-striped-pattern-trace{to{transform:translate(120%,-7cqi) rotate(-16deg)}}
@container(max-width:620px){.tx-striped-pattern>i:first-child{clip-path:polygon(0 0,100% 0,100% 14%,0 38%)}.tx-striped-pattern>i:nth-child(2){clip-path:polygon(0 38%,100% 14%,100% 100%,0 100%)}.tx-striped-pattern>i{mask-image:linear-gradient(to right,transparent,currentColor 42%)}.tx-striped-pattern>i:last-child{bottom:74%;left:54%}}
.tx-striped-pattern:not([data-running]) *{animation-play-state:paused!important;transition:none!important}
[data-motion=off] .tx-striped-pattern *,.tx-striped-pattern[data-motion=off] *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.tx-striped-pattern *{animation:none!important;transition:none!important}}
`}</style>
      <div
        data-effect=""
        ref={layer}
        className={"tx-striped-pattern " + className}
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
      </div>
    </>
  );
}
export default StripedPattern;
