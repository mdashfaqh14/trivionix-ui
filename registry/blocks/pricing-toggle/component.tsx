"use client";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

import { useEffect, useId, useRef, useState } from "react";

export interface PricingToggleProps {
  plan?: string;
  description?: string;
  monthly?: number;
  annual?: number;
  annualNote?: string;
  saveLabel?: string;
  features?: string[];
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function PricingToggle({
  plan = "Pro",
  description = "For teams shipping interfaces every week.",
  monthly = 24,
  annual = 19,
  annualNote = "$228 billed yearly",
  saveLabel = "Save 20%",
  features = [
    "Unlimited component copies",
    "MCP server access for Claude & Cursor",
    "Private registry for your team",
  ],
  ctaLabel = "Start 14-day trial",
  ctaHref = "#trial",
  style,
  className = "",
}: PricingToggleProps) {
  const reduced = useReducedMotion();
  const id = useId();
  const [isAnnual, setIsAnnual] = useState(false);
  const num = useRef<HTMLSpanElement>(null);
  const first = useRef(isAnnual);

  useEffect(() => {
    if (first.current === isAnnual) return;
    first.current = isAnnual;
    if (reduced || !num.current?.animate) return;
    num.current.animate(
      [
        { transform: `translateY(${isAnnual ? "40%" : "-40%"})`, opacity: 0 },
        { transform: "none", opacity: 1 },
      ],
      {
        duration: parseFloat(
          getComputedStyle(num.current).getPropertyValue("--tx-dur"),
        ),
        easing: getComputedStyle(num.current).getPropertyValue("--tx-ease"),
      },
    );
  }, [isAnnual, reduced]);

  return (
    <section
      aria-labelledby={`${id}-name`}
      style={style}
      className={`w-full max-w-[360px] rounded-[calc(var(--tx-radius)+6px)] border border-line bg-surface p-7 text-ink ${className}`}
    >
      <h3
        id={`${id}-name`}
        className="font-mono text-[13px] font-semibold uppercase tracking-[0.06em] text-muted"
      >
        {plan}
      </h3>
      <p className="mb-6 mt-2.5 text-[15px] leading-snug text-muted">
        {description}
      </p>

      <div className="flex items-center gap-3 text-[13px] font-medium">
        <label htmlFor={`${id}-switch`} className="cursor-pointer text-muted">
          Bill annually
        </label>
        <button
          id={`${id}-switch`}
          type="button"
          role="switch"
          aria-checked={isAnnual}
          onClick={() => setIsAnnual((v) => !v)}
          className={`relative h-6 w-[42px] flex-none rounded-full border  duration-[var(--tx-dur)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink motion-reduce:transition-none ${
            isAnnual ? "border-accent bg-accent" : "border-line bg-ink/[0.08]"
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute left-0.5 top-0.5 h-[18px] w-[18px] rounded-full bg-surface shadow transition-transform duration-[var(--tx-dur)] ease-[var(--tx-ease)] motion-reduce:transition-none ${
              isAnnual ? "translate-x-[18px]" : "translate-x-0"
            }`}
          />
        </button>
        <span className="rounded-full border border-line px-2 py-1 font-mono text-[11px]">
          {saveLabel}
        </span>
      </div>

      <p
        aria-live="polite"
        className="mb-1 mt-6 flex items-baseline gap-0.5 overflow-hidden"
      >
        <span className="mt-2 self-start text-[22px] font-medium text-muted">
          $
        </span>
        <span
          ref={num}
          className="inline-block text-[64px] font-semibold leading-none tracking-[-0.045em] tabular-nums"
        >
          {isAnnual ? annual : monthly}
        </span>
        <span className="text-sm text-muted">&nbsp;/ month</span>
      </p>
      <p className="mb-6 font-mono text-[13px] text-muted">
        {isAnnual ? annualNote : "Billed monthly"}
      </p>

      <ul className="mb-6 grid list-none gap-2.5 border-t border-line pt-5 text-sm">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="mt-px h-4 w-4 flex-none"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m5 12 5 5L20 7" />
            </svg>
            {f}
          </li>
        ))}
      </ul>

      <a
        href={ctaHref}
        className="flex justify-center rounded-xl bg-accent px-4 py-3.5 text-[15px] font-semibold tracking-tight text-accent-ink transition-transform duration-[var(--tx-dur-fast)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink motion-reduce:transition-none"
      >
        {ctaLabel}
      </a>
    </section>
  );
}

export default PricingToggle;
