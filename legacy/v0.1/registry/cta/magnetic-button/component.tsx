"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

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

export interface MagneticButtonProps {
  href?: string;
  children?: ReactNode;
  /** 0–1: how far the button follows the pointer. */
  strength?: number;
  className?: string;
}

export function MagneticButton({ href = "#start", children = "Start building", strength = 0.35, className = "" }: MagneticButtonProps) {
  const reduced = useReducedMotion();
  const btn = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const ease = "transition-transform duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";

  return (
    <div
      className={`inline-block p-7 ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || reduced || !btn.current) return;
        const r = btn.current.getBoundingClientRect();
        setOffset({ x: e.clientX - (r.left + r.width / 2), y: e.clientY - (r.top + r.height / 2) });
      }}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
    >
      <a
        ref={btn}
        href={href}
        className={`group inline-flex items-center rounded-full bg-[#D92D20] px-6 py-3.5 text-[15px] font-semibold tracking-tight text-white will-change-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-zinc-950 dark:focus-visible:outline-zinc-100 ${ease}`}
        style={{ transform: reduced ? undefined : `translate3d(${offset.x * strength}px, ${offset.y * strength}px, 0)` }}
      >
        <span
          className={`inline-flex items-center gap-2.5 ${ease}`}
          style={{ transform: reduced ? undefined : `translate3d(${offset.x * strength * 0.35}px, ${offset.y * strength * 0.35}px, 0)` }}
        >
          {children}
          <svg aria-hidden="true" viewBox="0 0 24 24" className={`h-4 w-4 group-hover:translate-x-[3px] group-focus-visible:translate-x-[3px] motion-reduce:translate-x-0 ${ease}`} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </a>
    </div>
  );
}

export default MagneticButton;
