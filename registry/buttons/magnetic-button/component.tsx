"use client";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

import { useRef, useState, type ReactNode } from "react";

export interface MagneticButtonProps {
  href?: string;
  children?: ReactNode;
  /** 0–1: how far the button follows the pointer. */
  strength?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function MagneticButton({
  href = "#start",
  children = "Start building",
  strength = 0.35,
  style,
  className = "",
}: MagneticButtonProps) {
  const reduced = useReducedMotion();
  const btn = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const ease =
    "transition-transform duration-[var(--tx-dur-slow)] ease-[var(--tx-ease)] motion-reduce:transition-none";

  return (
    <div
      style={style}
      className={`inline-block p-7 ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || reduced || !btn.current) return;
        const r = btn.current.getBoundingClientRect();
        setOffset({
          x: e.clientX - (r.left + r.width / 2),
          y: e.clientY - (r.top + r.height / 2),
        });
      }}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
    >
      <a
        ref={btn}
        href={href}
        className={`group inline-flex items-center rounded-full bg-accent px-6 py-3.5 text-[15px] font-semibold tracking-tight text-accent-ink will-change-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink ${ease}`}
        style={{
          transform: reduced
            ? undefined
            : `translate3d(${offset.x * strength}px, ${offset.y * strength}px, 0)`,
        }}
      >
        <span
          className={`inline-flex items-center gap-2.5 ${ease}`}
          style={{
            transform: reduced
              ? undefined
              : `translate3d(${offset.x * strength * 0.35}px, ${offset.y * strength * 0.35}px, 0)`,
          }}
        >
          {children}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className={`h-4 w-4 group-hover:translate-x-[3px] group-focus-visible:translate-x-[3px] motion-reduce:translate-x-0 ${ease}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </a>
    </div>
  );
}

export default MagneticButton;
