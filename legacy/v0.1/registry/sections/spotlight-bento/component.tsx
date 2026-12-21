"use client";

import { useRef, type ReactNode } from "react";

export interface BentoCell {
  title: string;
  body: string;
  /** Visual shown at the bottom of the cell. */
  visual?: ReactNode;
  /** Columns out of 6 on desktop. Cells stack full-width below 720px. */
  span?: 2 | 3 | 4 | 6;
}

export interface SpotlightBentoProps {
  eyebrow?: string;
  title?: string;
  cells?: BentoCell[];
  className?: string;
}

const code = "overflow-hidden text-ellipsis whitespace-nowrap rounded-[10px] border border-zinc-200 px-3.5 py-3 font-mono text-[12.5px] text-zinc-500 dark:border-[#26272B] dark:text-zinc-400";

const DEFAULT_CELLS: BentoCell[] = [
  {
    title: "Copy, don't install",
    body: "Pull any block into your repo with one command. You own every line.",
    span: 4,
    visual: (
      <div className={code}>
        <b className="font-medium text-zinc-950 dark:text-zinc-100">npx shadcn add</b> https://your-site.com/r/hold-to-confirm.json
      </div>
    ),
  },
  {
    title: "⌘K everywhere",
    body: "Search the whole library from the keyboard.",
    span: 2,
    visual: (
      <div aria-hidden="true" className="flex gap-1.5">
        {["⌘", "K"].map((k) => (
          <span key={k} className="grid h-9 min-w-9 place-items-center rounded-lg border border-b-[3px] border-zinc-200 px-2 font-mono text-sm dark:border-[#26272B]">
            {k}
          </span>
        ))}
      </div>
    ),
  },
  {
    title: "Build telemetry",
    body: "Bundle size per block, tracked each release.",
    span: 2,
    visual: (
      <div aria-hidden="true" className="flex h-12 items-end gap-1">
        {[30, 45, 38, 60, 52, 70, 44, 56].map((h, i) => (
          <i key={i} className={`flex-1 rounded-sm ${i === 6 ? "bg-zinc-950 dark:bg-zinc-100" : "bg-zinc-200 dark:bg-[#26272B]"}`} style={{ height: `${h}%` }} />
        ))}
      </div>
    ),
  },
  {
    title: "Zero runtime",
    body: "No package to update. No breaking changes.",
    span: 2,
    visual: (
      <div className="text-[44px] font-semibold leading-none tracking-[-0.04em] tabular-nums">
        0<small className="text-[0.4em] tracking-normal text-zinc-500"> kB</small>
      </div>
    ),
  },
  {
    title: "MCP-ready",
    body: "Claude Code and Cursor read the registry directly.",
    span: 2,
    visual: (
      <div className={code}>
        <b className="font-medium text-zinc-950 dark:text-zinc-100">/api/mcp</b> · 12 tools
      </div>
    ),
  },
];

const SPAN: Record<number, string> = { 2: "md:col-span-2", 3: "md:col-span-3", 4: "md:col-span-4", 6: "md:col-span-6" };

export function SpotlightBento({
  eyebrow = "Platform",
  title = "Everything ships from one file registry.",
  cells = DEFAULT_CELLS,
  className = "",
}: SpotlightBentoProps) {
  const grid = useRef<HTMLUListElement>(null);
  const frame = useRef(0);

  return (
    <section aria-label={title} className={`w-full max-w-[880px] text-zinc-950 dark:text-zinc-100 ${className}`}>
      <p className="mb-2.5 font-mono text-xs uppercase tracking-[0.06em] text-zinc-500 dark:text-zinc-400">{eyebrow}</p>
      <h2 className="mb-6 max-w-[18ch] text-[clamp(28px,5vw,40px)] font-semibold leading-[1.05] tracking-[-0.035em]">{title}</h2>
      <ul
        ref={grid}
        onPointerMove={(e) => {
          const { clientX, clientY } = e;
          cancelAnimationFrame(frame.current);
          frame.current = requestAnimationFrame(() => {
            grid.current?.querySelectorAll<HTMLLIElement>("li").forEach((c) => {
              const r = c.getBoundingClientRect();
              c.style.setProperty("--mx", `${clientX - r.left}px`);
              c.style.setProperty("--my", `${clientY - r.top}px`);
            });
          });
        }}
        className="group/grid m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-6"
      >
        {cells.map((c) => (
          <li
            key={c.title}
            className={`relative flex min-h-[170px] flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 transition-colors duration-[250ms] hover:border-[#D92D20]/45 motion-reduce:transition-none dark:border-[#26272B] dark:bg-[#141518] ${SPAN[c.span ?? 2]}`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/grid:opacity-100 motion-reduce:transition-none"
              style={{ background: "radial-gradient(280px circle at var(--mx,50%) var(--my,50%), rgba(217,45,32,0.12), transparent 65%)" }}
            />
            <div className="relative">
              <h3 className="mb-1 text-[17px] font-semibold tracking-tight">{c.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{c.body}</p>
            </div>
            {c.visual && <div className="relative">{c.visual}</div>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default SpotlightBento;
