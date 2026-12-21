"use client";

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
}

function prefersReduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "off";
}

export function PricingToggle({
  plan = "Pro",
  description = "For teams shipping interfaces every week.",
  monthly = 24,
  annual = 19,
  annualNote = "$228 billed yearly",
  saveLabel = "Save 20%",
  features = ["Unlimited component copies", "MCP server access for Claude & Cursor", "Private registry for your team"],
  ctaLabel = "Start 14-day trial",
  ctaHref = "#trial",
  className = "",
}: PricingToggleProps) {
  const id = useId();
  const [isAnnual, setIsAnnual] = useState(false);
  const num = useRef<HTMLSpanElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (prefersReduced() || !num.current?.animate) return;
    num.current.animate(
      [
        { transform: `translateY(${isAnnual ? "40%" : "-40%"})`, opacity: 0 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 300, easing: "cubic-bezier(0.16,1,0.3,1)" },
    );
  }, [isAnnual]);

  return (
    <section
      aria-labelledby={`${id}-name`}
      className={`w-full max-w-[360px] rounded-[20px] border border-zinc-200 bg-white p-7 text-zinc-950 dark:border-[#26272B] dark:bg-[#141518] dark:text-zinc-100 ${className}`}
    >
      <h3 id={`${id}-name`} className="font-mono text-[13px] font-semibold uppercase tracking-[0.06em] text-zinc-500 dark:text-zinc-400">
        {plan}
      </h3>
      <p className="mb-6 mt-2.5 text-[15px] leading-snug text-zinc-500 dark:text-zinc-400">{description}</p>

      <div className="flex items-center gap-3 text-[13px] font-medium">
        <label htmlFor={`${id}-switch`} className="cursor-pointer text-zinc-500 dark:text-zinc-400">
          Bill annually
        </label>
        <button
          id={`${id}-switch`}
          type="button"
          role="switch"
          aria-checked={isAnnual}
          onClick={() => setIsAnnual((v) => !v)}
          className={`relative h-6 w-[42px] flex-none rounded-full border transition-colors duration-[250ms] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-zinc-950 motion-reduce:transition-none dark:focus-visible:outline-zinc-100 ${
            isAnnual ? "border-[#D92D20] bg-[#D92D20]" : "border-zinc-200 bg-zinc-950/[0.08] dark:border-[#26272B] dark:bg-white/[0.08]"
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute left-0.5 top-0.5 h-[18px] w-[18px] rounded-full bg-white shadow transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
              isAnnual ? "translate-x-[18px]" : "translate-x-0"
            }`}
          />
        </button>
        <span className="rounded-full border border-zinc-200 px-2 py-1 font-mono text-[11px] dark:border-[#26272B]">{saveLabel}</span>
      </div>

      <p aria-live="polite" className="mb-1 mt-6 flex items-baseline gap-0.5 overflow-hidden">
        <span className="mt-2 self-start text-[22px] font-medium text-zinc-500 dark:text-zinc-400">$</span>
        <span ref={num} className="inline-block text-[64px] font-semibold leading-none tracking-[-0.045em] tabular-nums">
          {isAnnual ? annual : monthly}
        </span>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">/ month</span>
      </p>
      <p className="mb-6 font-mono text-[13px] text-zinc-500 dark:text-zinc-400">{isAnnual ? annualNote : "Billed monthly"}</p>

      <ul className="mb-6 grid list-none gap-2.5 border-t border-zinc-200 pt-5 text-sm dark:border-[#26272B]">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-px h-4 w-4 flex-none" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 12 5 5L20 7" />
            </svg>
            {f}
          </li>
        ))}
      </ul>

      <a
        href={ctaHref}
        className="flex justify-center rounded-xl bg-[#D92D20] px-4 py-3.5 text-[15px] font-semibold tracking-tight text-white transition-transform duration-200 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-zinc-950 motion-reduce:transition-none dark:focus-visible:outline-zinc-100"
      >
        {ctaLabel}
      </a>
    </section>
  );
}

export default PricingToggle;
