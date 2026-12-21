"use client";

import { useEffect, useState } from "react";

export interface FanCard {
  title: string;
  meta: string;
  href: string;
}

export interface CardFanProps {
  cards?: FanCard[];
  /** Horizontal distance between spread cards, in px. Scaled down below 480px. */
  gap?: number;
  label?: string;
  className?: string;
}

const DEFAULT_CARDS: FanCard[] = [
  { title: "Editorial", meta: "Magazine layout", href: "#editorial" },
  { title: "Obsidian", meta: "AI console", href: "#obsidian" },
  { title: "Telemetry", meta: "Mono charts", href: "#telemetry" },
  { title: "Ledger", meta: "Pricing ruler", href: "#ledger" },
];

function useSpread() {
  const [spread, setSpread] = useState(1);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 480px)");
    const update = () => setSpread(mq.matches ? 0.45 : 1);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return spread;
}

export function CardFan({ cards = DEFAULT_CARDS, gap = 110, label = "Recent projects", className = "" }: CardFanProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const spread = useSpread();
  const mid = (cards.length - 1) / 2;

  return (
    <nav
      aria-label={`${label} (hover or tab to spread the cards)`}
      className={`w-full max-w-[520px] ${className}`}
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <ul className="relative m-0 h-[250px] list-none p-0">
        {cards.map((card, i) => {
          const d = i - mid;
          const closed = `translateX(0) rotate(${d * 4}deg)`;
          const spreadT = `translateX(${d * gap * spread}px) translateY(${Math.abs(d) > 1 ? 14 : 0}px) rotate(${d * 9}deg)`;
          const lifted = active === i;
          return (
            <li
              key={card.href}
              className="absolute left-1/2 top-1/2 -ml-[75px] -mt-[100px] h-[200px] w-[150px] transition-transform duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
              style={{ transform: `${open ? spreadT : closed}${lifted ? " translateY(-10px)" : ""}`, zIndex: i + 1 }}
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
            >
              <a
                href={card.href}
                className="flex h-full flex-col justify-between rounded-[14px] border border-zinc-200 bg-white p-4 text-zinc-950 no-underline shadow-[0_12px_24px_-16px_rgba(0,0,0,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#D92D20] dark:border-[#26272B] dark:bg-[#141518] dark:text-zinc-100"
              >
                <span className={`font-mono text-xs transition-colors duration-200 ${lifted ? "text-[#D92D20]" : "text-zinc-500 dark:text-zinc-400"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  aria-hidden="true"
                  className="h-14 rounded-lg"
                  style={{ background: "repeating-linear-gradient(135deg, rgba(127,127,127,0.25) 0 1px, transparent 1px 8px)" }}
                />
                <span>
                  <span className="block text-lg font-semibold leading-tight tracking-tight">{card.title}</span>
                  <span className="block text-xs text-zinc-500 dark:text-zinc-400">{card.meta}</span>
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
