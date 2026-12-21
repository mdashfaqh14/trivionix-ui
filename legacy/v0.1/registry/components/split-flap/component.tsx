"use client";

import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:";

function prefersReduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "off";
}

export interface SplitFlapProps {
  /** Messages shown in turn. Uppercase letters, digits, ":" and spaces look best. */
  words?: string[];
  nextLabel?: string;
  className?: string;
}

export function SplitFlap({ words = ["DEPARTING 18:45", "BOARDING GATE 7", "ON TIME"], nextLabel = "Next message", className = "" }: SplitFlapProps) {
  const [index, setIndex] = useState(0);
  const [glyphs, setGlyphs] = useState<string[]>(() => [...words[0]]);
  const [tick, setTick] = useState(0);
  const [started, setStarted] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // Start the first flip when the board scrolls into view.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const word = words[index];
    if (prefersReduced()) {
      setGlyphs([...word]);
      return;
    }
    const remaining = [...word].map((_, i) => 5 + i * 2);
    setGlyphs([...word].map((c) => (c === " " ? " " : CHARS[0])));
    const id = window.setInterval(() => {
      let busy = false;
      setGlyphs([...word].map((c, i) => {
        if (c === " ") return " ";
        if (remaining[i] <= 0) return c;
        remaining[i] -= 1;
        busy = true;
        return CHARS[(Math.random() * CHARS.length) | 0];
      }));
      setTick((t) => t + 1);
      if (!busy) window.clearInterval(id);
    }, 55);
    return () => window.clearInterval(id);
  }, [index, started, words]);

  return (
    <div ref={root} className={`flex w-full flex-col items-center gap-4 ${className}`}>
      <p aria-hidden="true" className="m-0 flex flex-wrap justify-center gap-1 font-mono text-[clamp(18px,5vw,26px)] font-semibold leading-none tabular-nums text-zinc-950 [perspective:400px] dark:text-zinc-100">
        {glyphs.map((g, i) =>
          g === " " ? (
            <span key={i} className="inline-block w-[0.6em]" />
          ) : (
            <span
              key={i}
              className="relative inline-grid h-[1.75em] w-[1.35em] place-items-center rounded-md border border-zinc-200 bg-white after:absolute after:inset-x-0 after:top-1/2 after:h-px after:bg-zinc-200 dark:border-[#26272B] dark:bg-[#141518] dark:after:bg-[#26272B]"
            >
              <span key={tick} className="inline-block animate-[txflap_120ms_cubic-bezier(0.16,1,0.3,1)] motion-reduce:animate-none">
                {g}
              </span>
            </span>
          ),
        )}
      </p>
      <span role="status" aria-live="polite" className="sr-only">
        {words[index]}
      </span>
      <button
        type="button"
        onClick={() => setIndex((i) => (i + 1) % words.length)}
        className="rounded-full border border-zinc-200 px-4 py-2 text-[13px] font-medium text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#D92D20] dark:border-[#26272B] dark:text-zinc-100"
      >
        {nextLabel}
      </button>
      {/* Keyframes kept local so the component needs no Tailwind config change. */}
      <style>{`@keyframes txflap{from{transform:rotateX(-80deg);opacity:.35}to{transform:rotateX(0);opacity:1}}`}</style>
    </div>
  );
}

export default SplitFlap;
