"use client";
import { type CSSProperties, useRef, useEffect } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import { observeEffect } from "@/registry/lib/effect-visibility";
export type MeshGradientProps = {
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
export function MeshGradient({
  intensity = 0.96,
  speed = 1,
  accent = "var(--tx-accent)",
  accent2 = "var(--tx-accent-2)",
  ink = "var(--tx-ink)",
  className = "",
  style = {},
}: MeshGradientProps) {
  const reduced = useReducedMotion(),
    layer = useRef<HTMLDivElement>(null);

  useEffect(() => observeEffect(layer.current!, false), []);
  return (
    <>
      <style>{`.tx-mesh-gradient{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:var(--art-strength);container-type:inline-size;isolation:isolate}
.tx-mesh-gradient *{pointer-events:none;box-sizing:border-box}
.tx-mesh-gradient>i{position:absolute;display:block}
.tx-mesh-gradient{background:linear-gradient(125deg,var(--tx-canvas) 34%,color-mix(in srgb,var(--art-secondary) 30%,var(--tx-canvas)) 100%)}
.tx-mesh-gradient>i{--mix:var(--art-secondary);top:-48%;left:40%;width:74%;height:148%;background:radial-gradient(ellipse at center,var(--mix) 10%,transparent 69%);animation:tx-mesh-gradient-mix calc(var(--art-cycle) * 1.5) ease-in-out infinite}
.tx-mesh-gradient>i:nth-child(2){--mix:var(--art-primary);top:5%;left:56%;width:70%;height:142%;animation-delay:calc(var(--art-cycle) * -.3)}
.tx-mesh-gradient>i:nth-child(3){--mix:color-mix(in srgb,var(--art-secondary) 75%,var(--art-ink));top:43%;left:32%;width:62%;height:104%;animation-delay:calc(var(--art-cycle) * -.6)}
.tx-mesh-gradient>i:nth-child(4){--mix:color-mix(in srgb,var(--art-primary) 44%,var(--tx-canvas));top:8%;left:44%;width:56%;height:74%;animation-delay:calc(var(--art-cycle) * -.9)}
.tx-mesh-gradient>i:nth-child(5){--mix:color-mix(in srgb,var(--art-secondary) 20%,var(--tx-canvas));top:-26%;left:80%;width:30%;height:96%;animation-delay:calc(var(--art-cycle) * -1.2)}
@keyframes tx-mesh-gradient-mix{0%,100%{transform:translate(0,0)}33%{transform:translate(-14%,-8%) rotate(22deg)}66%{transform:translate(6%,13%) rotate(-14deg)}}
@container(max-width:620px){.tx-mesh-gradient>i:first-child{top:-32%;left:-10%;width:122%;height:75%}.tx-mesh-gradient>i:nth-child(2){top:-12%;left:38%;width:102%;height:74%}.tx-mesh-gradient>i:nth-child(3){top:5%;left:-48%;width:124%;height:75%}.tx-mesh-gradient>i:nth-child(4){top:-26%;left:4%;width:68%;height:64%}.tx-mesh-gradient>i:nth-child(5){left:32%;top:15%;width:84%;height:40%}}
.tx-mesh-gradient:not([data-running]) *{animation-play-state:paused!important;transition:none!important}
[data-motion=off] .tx-mesh-gradient *,.tx-mesh-gradient[data-motion=off] *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.tx-mesh-gradient *{animation:none!important;transition:none!important}}
`}</style>
      <div
        data-effect=""
        ref={layer}
        className={"tx-mesh-gradient " + className}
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
        <i></i>
      </div>
    </>
  );
}
export default MeshGradient;
