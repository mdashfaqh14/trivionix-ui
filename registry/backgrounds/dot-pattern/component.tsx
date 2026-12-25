"use client";
import { type CSSProperties, useRef, useEffect } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import { observeEffect } from "@/registry/lib/effect-visibility";
export type DotPatternProps = {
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
export function DotPattern({
  intensity = 0.96,
  speed = 1,
  accent = "var(--tx-accent)",
  accent2 = "var(--tx-accent-2)",
  ink = "var(--tx-ink)",
  className = "",
  style = {},
}: DotPatternProps) {
  const reduced = useReducedMotion(),
    layer = useRef<HTMLDivElement>(null);

  useEffect(() => observeEffect(layer.current!, false), []);
  return (
    <>
      <style>{`.tx-dot-pattern{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:var(--art-strength);container-type:inline-size;isolation:isolate}
.tx-dot-pattern *{pointer-events:none;box-sizing:border-box}
.tx-dot-pattern>i{position:absolute;display:block}
.tx-dot-pattern{--origin:75% 50%;--span:clamp(240px,40cqi,540px);background:radial-gradient(circle at var(--origin),color-mix(in srgb,var(--art-secondary) 22%,var(--tx-canvas)),transparent var(--span))}
.tx-dot-pattern>i:first-child,.tx-dot-pattern>i:nth-child(2){inset:0;background:radial-gradient(circle,var(--art-ink) 1.2px,transparent 1.7px) center/11px 11px;mask-image:radial-gradient(circle at var(--origin),transparent calc(var(--span)*.22),currentColor calc(var(--span)*.23),transparent calc(var(--span)*.7))}
.tx-dot-pattern>i:nth-child(2){background:radial-gradient(circle,var(--art-primary) 3.4px,transparent 4px) center/22px 22px;mask-image:radial-gradient(circle at var(--origin),transparent calc(var(--span)*.31),currentColor calc(var(--span)*.32) calc(var(--span)*.45),transparent calc(var(--span)*.46))}
.tx-dot-pattern>i:nth-child(n+3){width:var(--span);aspect-ratio:1;top:50%;left:75%;translate:-50% -50%;border-radius:50%;border:1px solid var(--art-secondary)}
.tx-dot-pattern>i:last-child{width:calc(var(--span)*.34);border:2px solid var(--art-primary);animation:tx-dot-pattern-orbit var(--art-cycle) linear infinite}
.tx-dot-pattern>i:last-child:before{content:"";position:absolute;top:50%;left:0;translate:-50% -50%;width:15%;height:15%;border-radius:50%;background:var(--art-primary);box-shadow:0 0 0 6px var(--tx-canvas)}
@keyframes tx-dot-pattern-orbit{to{transform:rotate(1turn)}}
@container(max-width:620px){.tx-dot-pattern>i:nth-child(n+3){left:58%;top:15%}.tx-dot-pattern>i:first-child,.tx-dot-pattern>i:nth-child(2){--origin:58% 15%}}
.tx-dot-pattern:not([data-running]) *{animation-play-state:paused!important;transition:none!important}
[data-motion=off] .tx-dot-pattern *,.tx-dot-pattern[data-motion=off] *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.tx-dot-pattern *{animation:none!important;transition:none!important}}
`}</style>
      <div
        data-effect=""
        ref={layer}
        className={"tx-dot-pattern " + className}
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
export default DotPattern;
