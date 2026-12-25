"use client";
import { type CSSProperties, useRef, useEffect } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import { observeEffect } from "@/registry/lib/effect-visibility";
export type GridPatternProps = {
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
export function GridPattern({
  intensity = 0.96,
  speed = 1,
  accent = "var(--tx-accent)",
  accent2 = "var(--tx-accent-2)",
  ink = "var(--tx-ink)",
  className = "",
  style = {},
}: GridPatternProps) {
  const reduced = useReducedMotion(),
    layer = useRef<HTMLDivElement>(null);

  useEffect(() => observeEffect(layer.current!, false), []);
  return (
    <>
      <style>{`.tx-grid-pattern{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:var(--art-strength);container-type:inline-size;isolation:isolate}
.tx-grid-pattern *{pointer-events:none;box-sizing:border-box}
.tx-grid-pattern>i{position:absolute;display:block}
.tx-grid-pattern{background:radial-gradient(ellipse at 78% 50%,color-mix(in srgb,var(--art-secondary) 22%,var(--tx-canvas)),transparent 65%)}
.tx-grid-pattern>i:nth-child(-n+2){inset:0;--rule:color-mix(in srgb,var(--art-ink) 35%,transparent);background:linear-gradient(to right,var(--rule) 1px,transparent 1px),linear-gradient(to bottom,var(--rule) 1px,transparent 1px);background-size:26px 26px;background-position:center;mask-image:radial-gradient(ellipse at 73% 43%,currentColor 20%,transparent 78%)}
.tx-grid-pattern>i:nth-child(2){--rule:var(--art-primary);background-size:130px 130px;mask-image:linear-gradient(130deg,transparent 36%,currentColor 70%,transparent)}
.tx-grid-pattern>i:nth-child(3){inset:0;background:radial-gradient(circle,var(--art-primary) 3px,transparent 3.5px) center/130px 130px;mask-image:linear-gradient(60deg,transparent 24%,currentColor 60%);animation:tx-grid-pattern-beat calc(var(--art-cycle) * .25) ease-in-out infinite alternate}
.tx-grid-pattern>i:last-child{top:50%;left:50%;width:130px;height:130px;transform:translate(calc(26cqi - 65px),-65px);border:2px solid var(--art-primary);background:repeating-linear-gradient(-45deg,color-mix(in srgb,var(--art-primary) 50%,transparent) 0 1px,transparent 1px 7px);box-shadow:0 0 0 26px color-mix(in srgb,var(--art-secondary) 14%,transparent)}
@keyframes tx-grid-pattern-beat{from{opacity:1}to{opacity:.25}}
@container(max-width:620px){.tx-grid-pattern>i:last-child{top:20%;left:32%;width:104px;height:104px;transform:translateY(-50%)}}
.tx-grid-pattern:not([data-running]) *{animation-play-state:paused!important;transition:none!important}
[data-motion=off] .tx-grid-pattern *,.tx-grid-pattern[data-motion=off] *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.tx-grid-pattern *{animation:none!important;transition:none!important}}
`}</style>
      <div
        data-effect=""
        ref={layer}
        className={"tx-grid-pattern " + className}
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
export default GridPattern;
