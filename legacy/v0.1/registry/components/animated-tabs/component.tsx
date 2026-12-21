"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";

export interface TabItem {
  label: string;
  title: string;
  body: string;
  stat?: string;
}

export interface AnimatedTabsProps {
  tabs?: TabItem[];
  label?: string;
  className?: string;
}

const DEFAULT_TABS: TabItem[] = [
  { label: "Overview", title: "Copy-paste ownership", body: "Every component is plain source in your repo. No runtime package, no lock-in.", stat: "0 kB runtime dependency" },
  { label: "Performance", title: "Transform-only motion", body: "Animations touch only transform and opacity, so they stay on the compositor.", stat: "60 fps · 180–350 ms" },
  { label: "Security", title: "Accessible by default", body: "Roving tab index, arrow-key navigation and a visible focus ring on every control.", stat: "WCAG 2.2 AA target" },
];

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function AnimatedTabs({ tabs = DEFAULT_TABS, label = "Plan details", className = "" }: AnimatedTabsProps) {
  const id = useId();
  const [active, setActive] = useState(0);
  const [bar, setBar] = useState({ x: 0, s: 0 });
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const place = useCallback(() => {
    const t = tabRefs.current[active];
    if (t) setBar({ x: t.offsetLeft, s: t.offsetWidth / 100 });
  }, [active]);

  useIsoLayoutEffect(place, [place]);

  useEffect(() => {
    if (!listRef.current) return;
    const ro = new ResizeObserver(place);
    ro.observe(listRef.current);
    document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, [place]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const map: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: tabs.length - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const next = (map[e.key] + tabs.length) % tabs.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className={`w-full max-w-[480px] text-zinc-950 dark:text-zinc-100 ${className}`}>
      <div
        ref={listRef}
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="relative flex gap-1 overflow-x-auto border-b border-zinc-200 [scrollbar-width:none] dark:border-[#26272B]"
      >
        {tabs.map((t, i) => (
          <button
            key={t.label}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            role="tab"
            id={`${id}-tab-${i}`}
            aria-controls={`${id}-panel-${i}`}
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={`flex-none rounded-md px-3.5 py-3 text-sm font-medium tracking-tight transition-colors duration-200 hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#D92D20] dark:hover:text-zinc-100 ${
              active === i ? "text-zinc-950 dark:text-zinc-100" : "text-zinc-500 dark:text-zinc-400"
            }`}
          >
            {t.label}
          </button>
        ))}
        <span
          aria-hidden="true"
          className="absolute bottom-[-1px] left-0 h-0.5 w-[100px] origin-left bg-[#D92D20] transition-transform duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(${bar.x}px) scaleX(${bar.s})` }}
        />
      </div>
      {tabs.map((t, i) => (
        <div
          key={t.label}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          tabIndex={0}
          hidden={active !== i}
          className="animate-[txtabs_300ms_cubic-bezier(0.16,1,0.3,1)] rounded-md px-0.5 pt-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D92D20] motion-reduce:animate-none"
        >
          <h4 className="mb-1.5 text-lg font-semibold tracking-tight">{t.title}</h4>
          <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{t.body}</p>
          {t.stat && <p className="mt-3.5 font-mono text-[13px] tabular-nums">{t.stat}</p>}
        </div>
      ))}
      <style>{`@keyframes txtabs{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}

export default AnimatedTabs;
