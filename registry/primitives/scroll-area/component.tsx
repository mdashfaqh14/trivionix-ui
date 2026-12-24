"use client";
import {
  type CSSProperties,
  useRef,
  useLayoutEffect,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type ScrollAreaProps = {
  /** Scrollable content. */
  content?: ReactNode;
  /** Accessible region name. */
  label?: string;
  /** Scrollable axis. */
  orientation?: "horizontal" | "vertical";
  /** Maximum viewport height in pixels. */
  height?: number;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function ScrollArea({
  content = null,
  label = "Scrollable content",
  orientation = "vertical",
  height = 160,
  className = "",
  style = {},
}: ScrollAreaProps) {
  const reduced = useReducedMotion();
  const host = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const root = host.current!;
    const viewport = root.querySelector("[role=region]") as HTMLElement,
      horizontal = root.dataset.axis === "horizontal";
    function sync() {
      const offset = horizontal
        ? Math.abs(viewport.scrollLeft)
        : viewport.scrollTop;
      const limit = horizontal
        ? viewport.scrollWidth - viewport.clientWidth
        : viewport.scrollHeight - viewport.clientHeight;
      root.toggleAttribute("data-before", offset > 1);
      root.toggleAttribute("data-after", offset < limit - 1);
    }
    const observer = new ResizeObserver(sync);
    observer.observe(viewport);
    observer.observe(viewport.firstElementChild!);
    viewport.addEventListener("scroll", sync);
    sync();
    return () => {
      observer.disconnect();
      viewport.removeEventListener("scroll", sync);
    };
  }, [orientation]);
  return (
    <>
      <style>{`.tx-scroll-area{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-scroll-area:focus-visible,.tx-scroll-area :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-scroll-area button{cursor:pointer}
 .tx-scroll-area{position:relative;width:100%;background:var(--tx-surface);border:1px solid var(--tx-line);border-radius:var(--tx-radius)}.tx-scroll-area>[role=region]{overflow:hidden auto;border-radius:inherit;scrollbar-width:thin;scrollbar-color:var(--tx-muted) var(--tx-surface);overscroll-behavior:contain;overflow-wrap:anywhere}.tx-scroll-area[data-axis=horizontal]>[role=region]{overflow:auto hidden}.tx-scroll-area[data-axis=horizontal]>div>div{width:max-content;min-width:100%}.tx-scroll-area:before,.tx-scroll-area:after{content:"";display:none;position:absolute;inset:0 9px auto 0;height:28px;background:linear-gradient(to bottom,var(--tx-surface),transparent);pointer-events:none;border-radius:inherit}.tx-scroll-area:after{top:auto;bottom:0;transform:rotate(180deg)}.tx-scroll-area[data-axis=horizontal]:before,.tx-scroll-area[data-axis=horizontal]:after{height:auto;width:28px;inset:0 auto 9px 0;background:linear-gradient(to right,var(--tx-surface),transparent)}.tx-scroll-area[data-axis=horizontal]:after{left:auto;right:0}.tx-scroll-area[data-before]:before,.tx-scroll-area[data-after]:after{display:block}.tx-scroll-area ol{padding:6px;margin:0;list-style:none}.tx-scroll-area li{padding:12px;border-bottom:1px solid var(--tx-line);font-variant-numeric:tabular-nums}.tx-scroll-area[data-axis=horizontal] ol{display:flex}.tx-scroll-area[data-axis=horizontal] li{padding:22px;border:0;border-right:1px solid var(--tx-line)}
 @media(prefers-reduced-motion:reduce){.tx-scroll-area,.tx-scroll-area *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-scroll-area,.tx-scroll-area[data-motion=off],[data-motion=off] .tx-scroll-area *,.tx-scroll-area[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-scroll-area " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        ref={host}
        data-axis={orientation}
      >
        <div
          role="region"
          tabIndex={0}
          aria-label={label}
          style={{ maxHeight: height }}
        >
          <div>{content}</div>
        </div>
      </div>
    </>
  );
}
export default ScrollArea;
