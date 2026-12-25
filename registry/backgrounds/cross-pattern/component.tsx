"use client";
import { type CSSProperties, useRef, useEffect } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import { observeEffect } from "@/registry/lib/effect-visibility";
export type CrossPatternProps = {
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
export function CrossPattern({
  intensity = 0.96,
  speed = 1,
  accent = "var(--tx-accent)",
  accent2 = "var(--tx-accent-2)",
  ink = "var(--tx-ink)",
  className = "",
  style = {},
}: CrossPatternProps) {
  const reduced = useReducedMotion(),
    layer = useRef<HTMLDivElement>(null);

  useEffect(() => observeEffect(layer.current!, false), []);
  return (
    <>
      <style>{`.tx-cross-pattern{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:var(--art-strength);container-type:inline-size;isolation:isolate}
.tx-cross-pattern *{pointer-events:none;box-sizing:border-box}
.tx-cross-pattern>i{position:absolute;display:block}
.tx-cross-pattern{--x:74%;--y:50%;background:radial-gradient(circle at var(--x) var(--y),color-mix(in srgb,var(--art-secondary) 23%,var(--tx-canvas)),transparent 55%)}
.tx-cross-pattern>i:first-child{inset:0;background:repeating-linear-gradient(to right,transparent 15px,var(--art-ink) 15px 17px,transparent 17px 32px),repeating-linear-gradient(to bottom,transparent 15px,var(--art-ink) 15px 17px,transparent 17px 32px);mask-image:radial-gradient(circle,var(--art-ink) 5px,transparent 5.5px),radial-gradient(ellipse at var(--x) var(--y),var(--art-ink) 15%,transparent 72%);background-size:32px 32px;mask-composite:intersect;mask-size:32px 32px,100% 100%;mask-repeat:repeat,no-repeat}
.tx-cross-pattern>i:nth-child(n+2){left:var(--x);top:var(--y);translate:-50% -50%;width:clamp(110px,20cqi,260px);aspect-ratio:1;border-radius:50%;background:color-mix(in srgb,var(--art-primary) 7%,transparent);border:1px solid var(--art-primary)}
.tx-cross-pattern>i:nth-child(3){background:none;border:2px dotted var(--art-secondary);animation:tx-cross-pattern-ping calc(var(--art-cycle) * .24) infinite alternate ease-in-out;transform:scale(1.22)}
.tx-cross-pattern>i:last-child{border:none;width:clamp(54px,9cqi,128px);border-radius:0;background:var(--art-primary);clip-path:polygon(40% 0,60% 0,60% 40%,100% 40%,100% 60%,60% 60%,60% 100%,40% 100%,40% 60%,0 60%,0 40%,40% 40%)}
@keyframes tx-cross-pattern-ping{to{transform:scale(1.6);opacity:.3}}
@container(max-width:620px){.tx-cross-pattern>i{--x:60%;--y:20%}}
.tx-cross-pattern:not([data-running]) *{animation-play-state:paused!important;transition:none!important}
[data-motion=off] .tx-cross-pattern *,.tx-cross-pattern[data-motion=off] *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.tx-cross-pattern *{animation:none!important;transition:none!important}}
`}</style>
      <div
        data-effect=""
        ref={layer}
        className={"tx-cross-pattern " + className}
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
export default CrossPattern;
