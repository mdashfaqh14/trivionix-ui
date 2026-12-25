"use client";
import { type CSSProperties, useRef, useEffect } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import { observeEffect } from "@/registry/lib/effect-visibility";
export type AuroraBgProps = {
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
export function AuroraBg({
  intensity = 0.96,
  speed = 1,
  accent = "var(--tx-accent)",
  accent2 = "var(--tx-accent-2)",
  ink = "var(--tx-ink)",
  className = "",
  style = {},
}: AuroraBgProps) {
  const reduced = useReducedMotion(),
    layer = useRef<HTMLDivElement>(null);

  useEffect(() => observeEffect(layer.current!, false), []);
  return (
    <>
      <style>{`.tx-aurora-bg{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:var(--art-strength);container-type:inline-size;isolation:isolate}
.tx-aurora-bg *{pointer-events:none;box-sizing:border-box}
.tx-aurora-bg>i{position:absolute;display:block}
.tx-aurora-bg{background:linear-gradient(156deg,var(--tx-canvas) 8%,color-mix(in srgb,var(--art-ink) 12%,var(--tx-canvas)) 50%,color-mix(in srgb,var(--art-secondary) 28%,var(--tx-canvas)))}
.tx-aurora-bg>i{top:14%;left:68%;width:24%;height:104%;border-radius:50%;background:radial-gradient(ellipse,var(--art-primary) 5%,color-mix(in srgb,var(--art-primary) 64%,transparent) 32%,transparent 70%);transform:rotate(32deg);animation:tx-aurora-bg-float var(--art-cycle) ease-in-out infinite alternate}
.tx-aurora-bg>i:nth-child(2){left:60%;top:-26%;width:31%;height:126%;background:radial-gradient(ellipse,var(--art-secondary) 2%,color-mix(in srgb,var(--art-secondary) 50%,transparent) 44%,transparent 70%);animation-delay:calc(var(--art-cycle) * -.6);transform:rotate(52deg)}
.tx-aurora-bg>i:last-child{left:78%;top:-32%;height:138%;background:radial-gradient(ellipse,color-mix(in srgb,var(--art-primary) 72%,var(--art-secondary)),transparent 70%);animation-delay:calc(var(--art-cycle) * -.3);transform:rotate(42deg)}
@keyframes tx-aurora-bg-float{0%{transform:translate(-14%,6%) rotate(42deg)}50%{transform:translate(24%,-12%) rotate(16deg)}100%{transform:translate(-6%,-14%) rotate(55deg)}}
@container(max-width:620px){.tx-aurora-bg>i:first-child{left:16%;top:-14%;height:80%;width:40%}.tx-aurora-bg>i:nth-child(2){left:38%;top:-24%;height:80%;width:48%}.tx-aurora-bg>i:last-child{left:68%;top:-14%;height:78%;width:42%}}
.tx-aurora-bg:not([data-running]) *{animation-play-state:paused!important;transition:none!important}
[data-motion=off] .tx-aurora-bg *,.tx-aurora-bg[data-motion=off] *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.tx-aurora-bg *{animation:none!important;transition:none!important}}
`}</style>
      <div
        data-effect=""
        ref={layer}
        className={"tx-aurora-bg " + className}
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
export default AuroraBg;
