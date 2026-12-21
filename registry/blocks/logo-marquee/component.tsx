"use client";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import type { ReactNode } from "react";

export interface MarqueeLogo {
  name: string;
  /** Optional 20×20 mark. Rendered with currentColor. */
  mark?: ReactNode;
}

export interface LogoMarqueeProps {
  logos?: MarqueeLogo[];
  eyebrow?: string;
  /** Seconds for one full loop. */
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}

const DEFAULT_LOGOS: MarqueeLogo[] = [
  {
    name: "Northwind",
    mark: <circle cx="10" cy="10" r="8" fill="currentColor" />,
  },
  {
    name: "Halcyon",
    mark: (
      <rect x="2" y="2" width="16" height="16" rx="3" fill="currentColor" />
    ),
  },
  { name: "Quarry", mark: <path d="M10 2 18 18H2z" fill="currentColor" /> },
  {
    name: "Verdance",
    mark: <path d="M2 10a8 8 0 0 1 16 0z" fill="currentColor" />,
  },
  {
    name: "Lumora",
    mark: (
      <circle
        cx="10"
        cy="10"
        r="7"
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
      />
    ),
  },
  { name: "Arcadia", mark: <path d="M2 18V2h16z" fill="currentColor" /> },
  {
    name: "Monolith",
    mark: <rect x="7" y="2" width="6" height="16" fill="currentColor" />,
  },
  {
    name: "Fieldnote",
    mark: (
      <path d="M3 4h14M3 10h14M3 16h9" stroke="currentColor" strokeWidth={3} />
    ),
  },
];

function Track({
  logos,
  duration,
  hidden,
}: {
  logos: MarqueeLogo[];
  duration: number;
  hidden?: boolean;
}) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className={`m-0 flex flex-none list-none gap-11 p-0 pr-11 animate-[txmarquee_linear_infinite] group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:flex-1 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-8 motion-reduce:gap-y-5 motion-reduce:p-0 motion-reduce:animate-none ${
        hidden ? "motion-reduce:hidden" : ""
      }`}
      style={{ animationDuration: `${duration}s` }}
    >
      {logos.map((l) => (
        <li
          key={l.name}
          className="inline-flex items-center gap-2 whitespace-nowrap text-[19px] font-semibold tracking-[-0.03em] text-muted  duration-[var(--tx-dur-fast)] hover:text-ink"
        >
          {l.mark && (
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="h-[18px] w-[18px]"
            >
              {l.mark}
            </svg>
          )}
          {l.name}
        </li>
      ))}
    </ul>
  );
}

export function LogoMarquee({
  logos = DEFAULT_LOGOS,
  eyebrow = "Trusted by product teams at",
  duration = 28,
  style,
  className = "",
}: LogoMarqueeProps) {
  const reduced = useReducedMotion();
  return (
    <section
      aria-label={eyebrow}
      style={style}
      className={`w-full max-w-[720px] text-center ${className}`}
    >
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.06em] text-muted">
        {eyebrow}
      </p>
      <div
        tabIndex={0}
        role="group"
        aria-label="Pause scrolling logos"
        className={
          reduced
            ? "group flex overflow-hidden [&&_ul]:flex-1 [&&_ul]:flex-wrap [&&_ul]:justify-center [&&_ul]:p-0"
            : "group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,currentColor_12%,currentColor_88%,transparent)] motion-reduce:[mask-image:none]"
        }
      >
        <Track logos={logos} duration={duration} />
        {!reduced && <Track logos={logos} duration={duration} hidden />}
      </div>
      <style>{`@keyframes txmarquee{to{transform:translateX(-100%)}}`}</style>
    </section>
  );
}

export default LogoMarquee;
