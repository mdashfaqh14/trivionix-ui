"use client";

import { useEffect, useRef, useState } from "react";

export interface TextRevealProps {
  eyebrow?: string;
  title?: string;
  body?: string;
  /** Show the full stop after the title in the accent colour. */
  accentStop?: boolean;
  replayLabel?: string;
  className?: string;
}

function Words({ text, offset, visible, instant }: { text: string; offset: number; visible: boolean; instant: boolean }) {
  return (
    <>
      {text.split(/(\s+)/).map((part, i) => {
        if (!part) return null;
        if (/^\s+$/.test(part)) return part;
        const index = offset + Math.floor(i / 2);
        return (
          <span key={i} className="-mb-[0.08em] inline-block overflow-hidden pb-[0.08em] align-top">
            <span
              className={`inline-block motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                instant ? "" : "transition-[transform,opacity] duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
              } ${visible ? "translate-y-0 opacity-100" : "translate-y-[105%] opacity-0"}`}
              style={{ transitionDelay: instant ? "0ms" : `${index * 35}ms` }}
            >
              {part}
            </span>
          </span>
        );
      })}
    </>
  );
}

export function TextReveal({
  eyebrow = "Manifesto",
  title = "Interfaces should feel built, not generated",
  body = "Every block in this library starts from a grid, a type scale and one accent. Motion is there to explain state, never to decorate it.",
  accentStop = true,
  replayLabel = "Replay",
  className = "",
}: TextRevealProps) {
  const root = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [instant, setInstant] = useState(false);
  const titleCount = title.split(/\s+/).length + 1;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const replay = () => {
    setInstant(true);
    setVisible(false);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setInstant(false);
        setVisible(true);
      }),
    );
  };

  return (
    <section ref={root} aria-label={title} className={`w-full max-w-[640px] text-zinc-950 dark:text-zinc-100 ${className}`}>
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.06em] text-zinc-500 dark:text-zinc-400">{eyebrow}</p>
      <h2 className="mb-4 text-[clamp(32px,7vw,56px)] font-semibold leading-[1.02] tracking-[-0.045em]">
        <Words text={title} offset={0} visible={visible} instant={instant} />
        {accentStop && <span className="text-[#D92D20]">.</span>}
      </h2>
      <p className="mb-6 max-w-[52ch] text-base leading-relaxed text-zinc-500 dark:text-zinc-400">
        <Words text={body} offset={titleCount} visible={visible} instant={instant} />
      </p>
      <button
        type="button"
        onClick={replay}
        className="rounded-full border border-zinc-200 px-4 py-2 text-[13px] font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#D92D20] dark:border-[#26272B]"
      >
        {replayLabel}
      </button>
    </section>
  );
}

export default TextReveal;
