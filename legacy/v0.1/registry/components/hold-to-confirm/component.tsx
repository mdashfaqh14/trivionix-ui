"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface HoldToConfirmProps {
  /** Idle label, e.g. "Hold to delete". */
  label?: string;
  /** Label shown once the hold completes. */
  confirmedLabel?: string;
  /** How long the user must hold, in ms. */
  duration?: number;
  /** Time before the button resets after confirming, in ms. Set 0 to stay confirmed. */
  resetAfter?: number;
  onConfirm?: () => void;
  className?: string;
}

export function HoldToConfirm({
  label = "Hold to delete",
  confirmedLabel = "Deleted",
  duration = 1400,
  resetAfter = 2000,
  onConfirm,
  className = "",
}: HoldToConfirmProps) {
  const [progress, setProgress] = useState(0);
  const [releasing, setReleasing] = useState(false);
  const [done, setDone] = useState(false);
  const raf = useRef<number | null>(null);
  const start = useRef(0);
  const doneRef = useRef(false);

  const frame = useCallback(
    (t: number) => {
      const p = Math.min((t - start.current) / duration, 1);
      setProgress(p);
      if (p >= 1) {
        raf.current = null;
        doneRef.current = true;
        setDone(true);
        onConfirm?.();
        return;
      }
      raf.current = requestAnimationFrame(frame);
    },
    [duration, onConfirm],
  );

  const begin = () => {
    if (doneRef.current || raf.current) return;
    setReleasing(false);
    start.current = performance.now();
    raf.current = requestAnimationFrame(frame);
  };

  const cancel = () => {
    if (!raf.current) return;
    cancelAnimationFrame(raf.current);
    raf.current = null;
    setReleasing(true);
    setProgress(0);
  };

  useEffect(() => {
    if (!done || !resetAfter) return;
    const id = window.setTimeout(() => {
      doneRef.current = false;
      setDone(false);
      setReleasing(true);
      setProgress(0);
    }, resetAfter);
    return () => window.clearTimeout(id);
  }, [done, resetAfter]);

  useEffect(() => () => { if (raf.current) cancelAnimationFrame(raf.current); }, []);

  const filled = progress > 0.5;

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <button
        type="button"
        aria-label={done ? confirmedLabel : `${label} (press and hold)`}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.currentTarget.setPointerCapture?.(e.pointerId);
          begin();
        }}
        onPointerUp={cancel}
        onPointerCancel={cancel}
        onBlur={cancel}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && !e.repeat) {
            e.preventDefault();
            begin();
          }
        }}
        onKeyUp={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            cancel();
          }
        }}
        className={`relative isolate inline-flex touch-none select-none items-center gap-2 overflow-hidden rounded-full border px-6 py-3.5 text-[15px] font-medium tracking-tight transition-[transform,color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#D92D20] motion-reduce:transition-none motion-reduce:active:scale-100 ${
          filled
            ? "border-[#D92D20] text-white"
            : "border-zinc-200 bg-white text-zinc-950 dark:border-[#26272B] dark:bg-[#141518] dark:text-zinc-100"
        }`}
      >
        <span
          aria-hidden="true"
          className={`absolute inset-0 -z-10 origin-left bg-[#D92D20] ${
            releasing ? "transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none" : ""
          }`}
          style={{ transform: `scaleX(${progress})` }}
        />
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
        </svg>
        <span>{done ? confirmedLabel : label}</span>
      </button>
      <p className="text-xs text-zinc-500 dark:text-zinc-400">Press and hold, or hold Space / Enter.</p>
      <span role="status" aria-live="polite" className="sr-only">
        {done ? confirmedLabel : ""}
      </span>
    </div>
  );
}

export default HoldToConfirm;
