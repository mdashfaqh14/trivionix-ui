"use client";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

import { useEffect, useRef, useState } from "react";

export interface FanCard {
  title: string;
  meta: string;
  href: string;
}

export interface CardFanProps {
  cards?: FanCard[];
  /** Horizontal distance between spread cards, in px. Limited by the measured container. */
  gap?: number;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}

const DEFAULT_CARDS: FanCard[] = [
  { title: "Editorial", meta: "Magazine layout", href: "#editorial" },
  { title: "Obsidian", meta: "AI console", href: "#obsidian" },
  { title: "Telemetry", meta: "Mono charts", href: "#telemetry" },
  { title: "Ledger", meta: "Pricing ruler", href: "#ledger" },
];

export function CardFan({
  cards = DEFAULT_CARDS,
  gap = 110,
  label = "Recent projects",
  style,
  className = "",
}: CardFanProps) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const nav = useRef<HTMLElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    observer.observe(nav.current!);
    return () => observer.disconnect();
  }, []);
  // Reserve the rotated card's bounding box and the focus outline.
  const step = Math.min(
    gap,
    Math.max(0, width - 212) / Math.max(1, cards.length - 1),
  );
  const mid = (cards.length - 1) / 2;

  return (
    <nav
      ref={nav}
      aria-label={`${label} (hover or tab to spread the cards)`}
      style={style}
      className={`w-full max-w-[520px] ${className}`}
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null))
          setOpen(false);
      }}
    >
      <ul className="relative m-0 h-[250px] list-none p-0">
        {cards.map((card, i) => {
          const d = i - mid;
          const closed = `translateX(0) rotate(${d * 4}deg)`;
          const spreadT = `translateX(${d * step}px) translateY(${Math.abs(d) > 1 ? 14 : 0}px) rotate(${d * 9}deg)`;
          const lifted = active === i;
          return (
            <li
              key={card.href}
              className="absolute left-1/2 top-1/2 -ml-[75px] -mt-[100px] h-[200px] w-[150px] transition-transform duration-[var(--tx-dur-slow)] ease-[var(--tx-ease)] motion-reduce:transition-none"
              style={{
                transform: `${open ? spreadT : closed}${lifted && !reduced ? " translateY(-10px)" : ""}`,
                zIndex: i + 1,
              }}
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
            >
              <a
                href={card.href}
                className="flex h-full flex-col justify-between rounded-tx border border-line bg-surface p-4 text-ink no-underline shadow-[0_12px_24px_-16px_color-mix(in_srgb,var(--tx-ink)_25%,transparent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent"
              >
                <span
                  className={`font-mono text-xs  duration-[var(--tx-dur-fast)] ${lifted ? "text-accent" : "text-muted"}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  aria-hidden="true"
                  className="h-14 rounded-lg"
                  style={{
                    background:
                      "repeating-linear-gradient(135deg, var(--tx-line) 0 1px, transparent 1px 8px)",
                  }}
                />
                <span>
                  <span className="block text-lg font-semibold leading-tight tracking-tight">
                    {card.title}
                  </span>
                  <span className="block text-xs text-muted">{card.meta}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default CardFan;
