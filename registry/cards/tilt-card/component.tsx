"use client";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

import { useRef, useState } from "react";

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
  style?: React.CSSProperties;
}

export function TiltCard({
  eyebrow = "Latency · p95",
  value = "42",
  unit = "ms",
  description = "Edge-rendered across 18 regions. The card tilts toward your pointer and the highlight follows it.",
  bars = [40, 62, 48, 70, 55, 80, 66, 44, 58, 35, 52, 30],
  maxTilt = 8,
  style,
  className = "",
}: TiltCardProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 50,
    tracking: false,
    hover: false,
  });

  return (
    <div
      style={style}
      className={`w-full max-w-[340px] [perspective:900px] ${className}`}
    >
      <article
        tabIndex={0}
        onFocus={() => setState((s) => ({ ...s, hover: true }))}
        onBlur={() => setState((s) => ({ ...s, hover: false }))}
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
        onPointerLeave={() =>
          setState((s) => ({
            ...s,
            rx: 0,
            ry: 0,
            tracking: false,
            hover: false,
          }))
        }
        className={`relative overflow-hidden rounded-[calc(var(--tx-radius)+4px)] border border-line bg-surface p-6 text-ink will-change-transform [transform-style:preserve-3d] motion-reduce:transition-none ${
          state.tracking
            ? "transition-transform duration-[var(--tx-dur-fast)] ease-linear"
            : "transition-transform duration-[var(--tx-dur-slow)] ease-[var(--tx-ease)]"
        }`}
        style={{
          transform: reduced
            ? undefined
            : `rotateX(${state.rx}deg) rotateY(${state.ry}deg)`,
        }}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-[var(--tx-dur)] ${state.hover ? "opacity-100" : "opacity-0"}`}
          style={{
            background: `radial-gradient(260px circle at ${state.gx}% ${state.gy}%, var(--tx-glow), transparent 70%)`,
          }}
        />
        <header className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.06em] text-muted">
          <span>{eyebrow}</span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-[7px] w-[7px] rounded-full bg-accent"
            />
            Live
          </span>
        </header>
        <p className="mb-1.5 mt-6 text-[clamp(48px,14vw,64px)] font-semibold leading-[0.9] tracking-[-0.04em] tabular-nums">
          {value}
          <small className="ml-1 text-[0.35em] tracking-normal text-muted">
            {unit}
          </small>
        </p>
        <p className="text-sm leading-relaxed text-muted">{description}</p>
        <div aria-hidden="true" className="mt-5 flex h-9 items-end gap-[3px]">
          {bars.map((h, i) => (
            <i
              key={i}
              className={`flex-1 rounded-sm ${i === bars.length - 1 ? "bg-ink" : "bg-line"}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </article>
    </div>
  );
}

export default TiltCard;
