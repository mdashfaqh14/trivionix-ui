"use client";
import {
  type CSSProperties,
  useId,
  useRef,
  useLayoutEffect,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type CarouselProps = {
  /** Named panels in reading order. */
  slides?: { label: string; content: ReactNode }[];
  /** Accessible carousel name. */
  label?: string;
  /** Rotate when idle and motion is allowed. */
  autoplay?: boolean;
  /** Milliseconds per slide with a one-second minimum. */
  interval?: number;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Carousel({
  slides = [],
  label = "Gallery",
  autoplay = false,
  interval = 8000,
  className = "",
  style = {},
}: CarouselProps) {
  const reduced = useReducedMotion();
  const host = useRef<HTMLElement>(null),
    id = useId();
  useLayoutEffect(() => {
    const root = host.current!;
    if (!root) return;
    const track = root.querySelector<HTMLElement>("[data-track]")!;
    const panels = Array.from(track.children) as HTMLElement[];
    const tabs = Array.from(
      root.querySelectorAll<HTMLButtonElement>("[role=tab]"),
    );
    const play = root.querySelector<HTMLButtonElement>("[data-play]");
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0,
      paused = false,
      active = -1;
    function select(index: number) {
      if (index === active || !tabs[index]) return;
      active = index;
      tabs.forEach((tab, i) => {
        tab.setAttribute("aria-selected", String(i === active));
        tab.tabIndex = i === active ? 0 : -1;
        panels[i].inert = i !== active;
        panels[i].setAttribute("aria-hidden", String(i !== active));
      });
    }
    function go(index: number) {
      const next = (index + tabs.length) % tabs.length;
      select(next);
      track.scrollTo({ left: panels[next].offsetLeft, behavior: "instant" });
    }
    function scroll() {
      select(Math.round(track.scrollLeft / Math.max(1, track.clientWidth)));
    }
    function key(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const next = (
        {
          ArrowLeft: active - 1,
          ArrowRight: active + 1,
          Home: 0,
          End: tabs.length - 1,
        } as Record<string, number>
      )[e.key];
      if (next === undefined) return;
      if (
        !(e.target as Element).closest("button,[role=tabpanel],[data-track]") ||
        (e.target as Element).closest("input,textarea,select,[contenteditable]")
      )
        return;
      e.preventDefault();
      go(next);
      if ((e.target as Element).matches("[role=tab]"))
        tabs[active].focus({ preventScroll: true });
    }
    function click(e: MouseEvent) {
      const target = (e.target as Element).closest("button");
      if (!target || !target.closest("[data-controls]")) return;
      const i = tabs.indexOf(target);
      if (i >= 0) go(i);
      else if (target === play) {
        paused = !paused;
        sync();
      } else
        go(
          active +
            (target === target.parentElement?.firstElementChild ? -1 : 1),
        );
    }
    function sync() {
      window.clearInterval(timer);
      if (!play) return;
      const reduced =
        media.matches || document.documentElement.dataset.motion === "off";
      play.disabled = reduced;
      play.textContent = paused || reduced ? "Play" : "Pause";
      if (
        paused ||
        reduced ||
        document.hidden ||
        root.matches(":hover,:focus-within")
      )
        return;
      timer = window.setInterval(
        () => {
          if (!root.matches(":hover,:focus-within")) go(active + 1);
        },
        Math.max(1000, Number(root.dataset.interval) || 8000),
      );
    }
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributeFilter: ["data-motion"],
    });
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    root.addEventListener("click", click);
    root.addEventListener("keydown", key);
    track.addEventListener("scroll", scroll);
    const events = ["mouseenter", "mouseleave", "focusin", "focusout"];
    events.forEach((name) => root.addEventListener(name, sync));
    scroll();
    sync();
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      root.removeEventListener("click", click);
      root.removeEventListener("keydown", key);
      track.removeEventListener("scroll", scroll);
      events.forEach((name) => root.removeEventListener(name, sync));
    };
  }, [autoplay, interval, slides.length]);
  if (!slides.length) return null;
  return (
    <>
      <style>{`.tx-carousel{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-carousel:focus-visible,.tx-carousel :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-carousel button{cursor:pointer}
 .tx-carousel{width:100%}.tx-carousel>[data-track]{position:relative;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;border-radius:var(--tx-radius);background:var(--tx-surface)}.tx-carousel [role=tabpanel]{flex:0 0 100%;min-width:0;scroll-snap-align:start;overflow-wrap:anywhere;text-align:center;padding:14px}.tx-carousel [role=tabpanel] svg{display:block;width:100%;margin-bottom:10px}.tx-carousel [data-controls],.tx-carousel [role=tablist]{display:flex;align-items:center;justify-content:center;flex-wrap:wrap}.tx-carousel [data-controls]{gap:8px;margin-top:12px}.tx-carousel button{display:grid;place-items:center;min-width:32px;min-height:32px;border-radius:var(--tx-radius);background:var(--tx-surface-2)}.tx-carousel button[role=tab]{background:none;min-width:24px}.tx-carousel [role=tab]:before{content:"";height:8px;width:8px;border-radius:50%;background:var(--tx-muted)}.tx-carousel [aria-selected=true]:before{width:14px;height:14px;background:var(--tx-accent)}.tx-carousel [data-play]{font-size:13px;width:58px}.tx-carousel [data-play]:disabled{color:var(--tx-muted);cursor:default}
 @media(prefers-reduced-motion:reduce){.tx-carousel,.tx-carousel *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-carousel,.tx-carousel[data-motion=off],[data-motion=off] .tx-carousel *,.tx-carousel[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <section
        className={"tx-carousel " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        ref={host}
        aria-label={label}
        aria-roledescription="carousel"
        data-interval={interval}
      >
        <div data-track role="group" aria-label="Slides" tabIndex={0}>
          {slides.map(({ content }, i) => (
            <div
              role="tabpanel"
              key={i}
              id={id + i}
              aria-labelledby={id + i + "-tab"}
            >
              {content}
            </div>
          ))}
        </div>
        <div data-controls>
          <button type="button" aria-label="Previous slide">
            ←
          </button>
          <div role="tablist" aria-label="Slides">
            {slides.map(({ label }, i) => (
              <button
                type="button"
                role="tab"
                aria-label={label}
                key={i}
                aria-selected={i === 0}
                aria-controls={id + i}
                id={id + i + "-tab"}
              />
            ))}
          </div>
          <button type="button" aria-label="Next slide">
            →
          </button>
          {autoplay && (
            <button type="button" data-play>
              Pause
            </button>
          )}
        </div>
      </section>
    </>
  );
}
export default Carousel;
