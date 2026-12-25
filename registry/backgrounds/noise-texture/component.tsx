"use client";
import { type CSSProperties, useRef, useEffect, useId } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import { observeEffect } from "@/registry/lib/effect-visibility";
export type NoiseTextureProps = {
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
export function NoiseTexture({
  intensity = 0.96,
  speed = 1,
  accent = "var(--tx-accent)",
  accent2 = "var(--tx-accent-2)",
  ink = "var(--tx-ink)",
  className = "",
  style = {},
}: NoiseTextureProps) {
  const reduced = useReducedMotion(),
    layer = useRef<HTMLDivElement>(null);
  const grain = useId();
  useEffect(() => observeEffect(layer.current!, false), []);
  return (
    <>
      <style>{`.tx-noise-texture{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:var(--art-strength);container-type:inline-size;isolation:isolate}
.tx-noise-texture *{pointer-events:none;box-sizing:border-box}
.tx-noise-texture>i{position:absolute;display:block}
.tx-noise-texture{background:linear-gradient(172deg,color-mix(in srgb,var(--art-secondary) 78%,var(--tx-canvas)),color-mix(in srgb,var(--art-primary) 44%,var(--tx-canvas)) 60%,var(--tx-canvas))}
.tx-noise-texture>i:first-child{width:clamp(106px,18cqi,242px);aspect-ratio:1;border-radius:50%;left:74%;top:40%;translate:-50% -50%;background:var(--art-primary);animation:tx-noise-texture-sun var(--art-cycle) ease-in-out infinite alternate}
.tx-noise-texture>i:nth-child(2){inset:0;background:color-mix(in srgb,var(--art-secondary) 80%,var(--art-ink));clip-path:polygon(0 82%,46% 58%,66% 52%,74% 56%,86% 47%,94% 49%,100% 40%,100% 100%,0 100%)}
.tx-noise-texture>i:nth-child(3){inset:0;background:color-mix(in srgb,var(--art-ink) 72%,var(--art-secondary));clip-path:polygon(0 75%,55% 62%,74% 69%,81% 65%,100% 56%,100% 100%,0 100%)}
.tx-noise-texture>svg{position:absolute;inset:0;mix-blend-mode:overlay;opacity:.85}
@keyframes tx-noise-texture-sun{to{transform:translate(9%,-15%)}}
@container(max-width:620px){.tx-noise-texture>i:first-child{left:62%;top:19%}.tx-noise-texture>i:nth-child(2),.tx-noise-texture>i:nth-child(3){bottom:54%}}
.tx-noise-texture:not([data-running]) *{animation-play-state:paused!important;transition:none!important}
[data-motion=off] .tx-noise-texture *,.tx-noise-texture[data-motion=off] *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.tx-noise-texture *{animation:none!important;transition:none!important}}
`}</style>
      <div
        data-effect=""
        ref={layer}
        className={"tx-noise-texture " + className}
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
        <svg aria-hidden="true" width="100%" height="100%">
          <defs>
            <filter
              id={grain}
              x="0%"
              y="0%"
              width="100%"
              height="100%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency=".78"
                numOctaves="3"
                seed="17"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0" intercept="1" />
              </feComponentTransfer>
            </filter>
          </defs>
          <rect width="100%" height="100%" filter={"url(#" + grain + ")"} />
        </svg>
      </div>
    </>
  );
}
export default NoiseTexture;
