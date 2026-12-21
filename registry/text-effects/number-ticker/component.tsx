"use client";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

import { useEffect, useMemo, useRef, useState } from "react";

export interface Stat {
  label: string;
  value: number;
  decimals?: number;
  unit?: string;
  /** Small line under the number. Text inside **double asterisks** is shown in the accent colour. */
  note?: string;
}

export interface NumberTickerProps {
  stats?: Stat[];
  label?: string;
  /** Count-up length in ms. */
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}

const DEFAULT_STATS: Stat[] = [
  { label: "Components shipped", value: 1280, note: "**+48** this month" },
  {
    label: "Registry uptime",
    value: 99.98,
    decimals: 2,
    unit: "%",
    note: "last 90 days",
  },
  {
    label: "Median build",
    value: 1.4,
    decimals: 1,
    unit: "s",
    note: "per block",
  },
  { label: "Countries", value: 42, note: "active installs" },
];

const easeOut = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

function Ticker({
  value,
  decimals = 0,
  duration,
}: {
  value: number;
  decimals?: number;
  duration: number;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(0);
  const fmt = useMemo(
    () =>
      new Intl.NumberFormat(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }),
    [decimals],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();

        if (reduced) {
          setShown(value);
          return;
        }
        const t0 = performance.now();
        const step = (t: number) => {
          const p = Math.min((t - t0) / duration, 1);
          setShown(value * easeOut(p));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration, reduced]);

  return (
    <>
      <span ref={ref} data-value={value} aria-hidden="true">
        {fmt.format(shown)}
      </span>
      <span className="sr-only">{fmt.format(value)}</span>
    </>
  );
}

function Note({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
        part.startsWith("**") ? (
          <b key={i} className="font-medium text-accent">
            {part.slice(2, -2)}
          </b>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function NumberTicker({
  stats = DEFAULT_STATS,
  label = "Library metrics",
  duration = 1400,
  style,
  className = "",
}: NumberTickerProps) {
  return (
    <section
      aria-label={label}
      style={style}
      className={`w-full max-w-[880px] text-ink ${className}`}
    >
      <dl className="m-0 grid grid-cols-2 border-y border-line md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`min-w-0 border-line px-5 py-6 ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "border-t md:border-t-0" : ""} ${
              i > 0 ? "md:border-l" : ""
            }`}
          >
            <dt className="mb-3.5 font-mono text-xs uppercase tracking-[0.04em] text-muted">
              {s.label}
            </dt>
            <dd className="m-0 whitespace-nowrap text-[clamp(32px,6vw,48px)] font-semibold leading-none tracking-[-0.04em] tabular-nums">
              <Ticker
                value={s.value}
                decimals={s.decimals}
                duration={duration}
              />
              {s.unit && (
                <small className="ml-0.5 text-[0.45em] tracking-normal text-muted">
                  {s.unit}
                </small>
              )}
              {s.note && (
                <span className="mt-2.5 block whitespace-normal font-mono text-xs font-medium tracking-normal text-muted">
                  <Note text={s.note} />
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default NumberTicker;
