"use client";

import { useEffect, useRef, useState } from "react";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches || document.documentElement.dataset.motion === "off");
    update();
    mq.addEventListener("change", update);
    const mo = new MutationObserver(update);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
    return () => {
      mq.removeEventListener("change", update);
      mo.disconnect();
    };
  }, []);
  return reduced;
}

export interface TiltCardProps {
  eyebrow?: string;
  value?: string;
  unit?: string;
  description?: string;
  /** 12 bar heights, 0–100. The last bar is drawn in ink. */
  bars?: number[];
  /** Maximum tilt in degrees. */
  maxTilt?: number;
  className?: string;
}

export function TiltCard({
  eyebrow = "Latency · p95",
  value = "42",
  unit = "ms",
  description = "Edge-rendered across 18 regions. The card tilts toward your pointer and the highlight follows it.",
  bars = [40, 62, 48, 70, 55, 80, 66, 44, 58, 35, 52, 30],
  maxTilt = 8,
  className = "",
}: TiltCardProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, tracking: false, hover: false });

  return (
    <div className={`w-full max-w-[340px] [perspective:900px] ${className}`}>
      <article
        ref={ref}
        aria-label={`${eyebrow}: ${value} ${unit}`}
        onPointerMove={(e) => {
          if (!ref.current) return;
          const r = ref.current.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          const tilt = !reduced && e.pointerType === "mouse";
          setState({
            gx: px * 100,
            gy: py * 100,
            ry: tilt ? (px - 0.5) * 2 * maxTilt : 0,
            rx: tilt ? (0.5 - py) * 2 * maxTilt : 0,
            tracking: tilt,
            hover: true,
          });
        }}
        onPointerLeave={() => setState((s) => ({ ...s, rx: 0, ry: 0, tracking: false, hover: false }))}
        className={`relative overflow-hidden rounded-[18px] border border-zinc-200 bg-white p-6 text-zinc-950 will-change-transform [transform-style:preserve-3d] motion-reduce:transition-none dark:border-[#26272B] dark:bg-[#141518] dark:text-zinc-100 ${
          state.tracking ? "transition-transform duration-[120ms] ease-linear" : "transition-transform duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
        }`}
        style={{ transform: reduced ? undefined : `rotateX(${state.rx}deg) rotateY(${state.ry}deg)` }}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-[250ms] ${state.hover ? "opacity-100" : "opacity-0"}`}
          style={{ background: `radial-gradient(260px circle at ${state.gx}% ${state.gy}%, rgba(127,127,127,0.14), transparent 70%)` }}
        />
        <header className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.06em] text-zinc-500 dark:text-zinc-400">
          <span>{eyebrow}</span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-[#D92D20]" />
            Live
          </span>
        </header>
        <p className="mb-1.5 mt-6 text-[clamp(48px,14vw,64px)] font-semibold leading-[0.9] tracking-[-0.04em] tabular-nums">
          {value}
          <small className="ml-1 text-[0.35em] tracking-normal text-zinc-500 dark:text-zinc-400">{unit}</small>
        </p>
        <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{description}</p>
        <div aria-hidden="true" className="mt-5 flex h-9 items-end gap-[3px]">
          {bars.map((h, i) => (
            <i
              key={i}
              className={`flex-1 rounded-sm ${i === bars.length - 1 ? "bg-zinc-950 dark:bg-zinc-100" : "bg-zinc-200 dark:bg-[#26272B]"}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </article>
    </div>
  );
}

export default TiltCard;
