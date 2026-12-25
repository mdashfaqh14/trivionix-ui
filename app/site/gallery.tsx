"use client";
import Link from "next/link";
import {
  ArrowUpRight,
  Boxes,
  Wallpaper,
  ChevronDown,
  Layers,
  LayoutGrid,
  MousePointer2,
  PanelTop,
  Search,
  Tags,
  Type,
  X,
} from "lucide-react";
import { useEffect, useState, useRef, type CSSProperties } from "react";
import type index from "@/public/search.json";
import { Shell } from "./shell";
import { useSettings, type Studio } from "./use-settings";
import { resolveTheme } from "./theme";

const categories = {
  all: LayoutGrid,
  primitives: Layers,
  backgrounds: Wallpaper,
  blocks: Boxes,
  buttons: MousePointer2,
  cards: Layers,
  navigation: PanelTop,
  "text-effects": Type,
};

const order = [
  "card-fan",
  "magnetic-button",
  "tilt-card",
  "animated-tabs",
  "split-flap",
  "pricing-toggle",
  "number-ticker",
  "hold-to-confirm",
  "spotlight-bento",
  "command-palette",
  "logo-marquee",
  "text-reveal",
];
const rank = (slug: string) =>
  order.includes(slug) ? order.indexOf(slug) : order.length;

const pretty = (v: string) =>
  v.replaceAll("-", " ").replace(/\b\w/g, (l) => l.toUpperCase());

function Wave() {
  return (
    <svg aria-hidden="true" className="wave" viewBox="0 0 640 240" fill="none">
      <defs>
        <linearGradient id="thread">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset=".19" stopColor="currentColor" stopOpacity=".4" />
          <stop offset=".6" stopColor="currentColor" />
          <stop offset=".87" stopColor="currentColor" stopOpacity=".62" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      {Array.from({ length: 43 }, (_, i) => {
        const t = i / 42;
        return (
          <path
            key={i}
            stroke="url(#thread)"
            strokeWidth="1.15"
            d={[
              "M0",
              144 + 47 * t,
              "C 105",
              145 - 82 * t,
              155,
              18 + 240 * t,
              268,
              123 + 45 * t,
              "S 400",
              232 - 258 * t,
              467,
              112 - 68 * t,
              "S 570",
              19 + 150 * t,
              640,
              73 + 72 * t,
            ].join(" ")}
          />
        );
      })}
    </svg>
  );
}

function Sample({ slug, studio }: { slug: string; studio: Studio }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [revision, refresh] = useState(0);
  const { mode, s } = studio;
  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin: "280px" },
    );
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const frame = box.current?.querySelector("iframe");
    if (!frame || !near || !frame.hasAttribute("data-ready")) return;
    const doc = frame.contentDocument,
      stage = doc?.querySelector<HTMLElement>("main[data-tx-theme]");
    if (!stage || !doc) return;
    const outer = box.current!;
    const instance = stage.querySelector<HTMLElement>("[data-instance]")!;
    doc.documentElement.dataset.motion = s.motion;
    stage.dataset.theme = mode;
    stage.dataset.txTheme = s.theme;
    stage.dataset.txBg = s.bg;
    stage.dataset.txTexture = s.texture;
    Object.entries(resolveTheme(s, mode).vars).forEach(([key, value]) =>
      stage.style.setProperty(key, value),
    );
    stage.style.fontFamily = "var(--tx-font-display)";
    if (s.bg === "solid") {
      stage.style.backgroundColor = "transparent";
      doc.body.style.backgroundColor = "transparent";
    } else stage.style.removeProperty("background-color");
    const fit = () => {
      const width = Math.max(320, outer.clientWidth);
      const natural =
        slug === "spotlight-bento" || slug === "number-ticker"
          ? 920
          : slug === "text-reveal"
            ? 680
            : slug === "animated-tabs"
              ? 530
              : slug === "split-flap"
                ? 600
                : slug === "card-fan"
                  ? 510
                  : Math.max(width, 390);
      frame.style.width = natural + "px";
      const height = instance.offsetHeight;
      const scale = Math.min(
        1,
        (outer.clientWidth - 14) / natural,
        (outer.clientHeight - 18) / Math.max(1, height - 64),
      );
      frame.style.height = Math.max(height, outer.clientHeight / scale) + "px";
      frame.style.transform = "translate(-50%,-50%) scale(" + scale + ")";
      frame.style.opacity = "1";
    };
    stage.style.display = "grid";
    stage.style.alignItems = "center";
    const ro = new ResizeObserver(fit);
    ro.observe(instance);
    ro.observe(outer);
    fit();
    return () => ro.disconnect();
  }, [revision, near, slug, mode, s]);
  return (
    <div className="sample" ref={box}>
      {near && (
        <iframe
          loading="lazy"
          title={pretty(slug) + " preview"}
          src={"/preview/react/" + slug + "?embedded=1"}
          ref={(node) => {
            if (!node) return;
            const ready = () => {
              node.dataset.ready = "";
              refresh((i) => i + 1);
            };
            node.addEventListener("tx-ready", ready);
            return () => node.removeEventListener("tx-ready", ready);
          }}
        />
      )}
    </div>
  );
}

function Grid({ items, studio }: { items: typeof index; studio: Studio }) {
  const grid = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState({
    start: 0,
    end: 60,
    before: 0,
    after: 0,
  });
  useEffect(() => {
    if (items.length <= 60) return;
    const node = grid.current!;
    function measure() {
      const cols = getComputedStyle(node).gridTemplateColumns.split(" ").length;
      const row =
        node.children[0].getBoundingClientRect().height +
        parseFloat(getComputedStyle(node).rowGap);
      const count = Math.ceil(items.length / cols);
      const first = Math.min(
        count - 1,
        Math.max(0, Math.floor(-node.getBoundingClientRect().top / row) - 2),
      );
      const last = Math.min(count, first + Math.ceil(innerHeight / row) + 6);
      setRange({
        start: first * cols,
        end: last * cols,
        before: first * row,
        after: (count - last) * row,
      });
    }
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [items.length]);
  const large = items.length > 60;
  return (
    <div
      ref={grid}
      className="cards"
      style={
        large
          ? ({
              paddingTop: range.before,
              paddingBottom: range.after,
            } as CSSProperties)
          : undefined
      }
    >
      {(large ? items.slice(range.start, range.end) : items).map((item) => (
        <article key={item.slug} className="tile">
          <Sample slug={item.slug} studio={studio} />
          <Link prefetch={false} href={"/c/" + item.slug + studio.hash}>
            <div>
              <h2>{item.title}</h2>
              <span>{pretty(item.category)}</span>
            </div>
            <ArrowUpRight />
          </Link>
        </article>
      ))}
    </div>
  );
}
export default function Gallery({ entries }: { entries: typeof index }) {
  const tags = Array.from(new Set(entries.flatMap((i) => i.tags))).sort();
  const catalog = [...entries].sort((a, b) => rank(a.slug) - rank(b.slug));
  const studio = useSettings();
  const [query, search] = useState("");
  const [category, choose] = useState("all");
  const [active, select] = useState<string[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        e.key === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        document.activeElement !== input.current
      ) {
        e.preventDefault();
        input.current?.focus();
      }
      if (e.key === "Escape") menu.current?.removeAttribute("open");
    }
    function close(e: PointerEvent) {
      if (!menu.current?.contains(e.target as Node))
        menu.current?.removeAttribute("open");
    }
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", close);
    };
  }, []);
  const items = catalog.filter(
    (item) =>
      (category === "all" || category === item.category) &&
      (!active.length || active.some((t) => item.tags.includes(t))) &&
      query
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .every((word) =>
          [item.slug, item.title, item.category, item.summary, ...item.tags]
            .join(" ")
            .toLowerCase()
            .includes(word),
        ),
  );
  return (
    <Shell studio={studio}>
      <main className="wrap gallery">
        <section className="intro">
          <Wave />
          <div className="intro-copy">
            <h1>
              Component library<span>.</span>
            </h1>
            <p>
              Animated components for React and HTML. Copy the code, make it
              yours.
            </p>
            <div className="search">
              <Search />
              <input
                type="search"
                aria-label="Search components"
                placeholder="Search components..."
                value={query}
                onChange={(e) => search(e.target.value)}
                ref={input}
              />
              <kbd>/</kbd>
            </div>
          </div>
        </section>
        <div className="filters">
          <div className="chips" role="group" aria-label="Category">
            {Object.entries(categories).map(([key, Icon]) => (
              <button
                key={key}
                aria-pressed={category === key}
                onClick={() => choose(key)}
              >
                <Icon />
                {pretty(key)}
                {key === "all" && <span>{catalog.length}</span>}
              </button>
            ))}
          </div>
          <details className="tag-menu" ref={menu}>
            <summary className="btn">
              <Tags />
              Tags{active.length ? " (" + active.length + ")" : ""}
              <ChevronDown />
            </summary>
            <div className="tagbox">
              {tags.map((tag) => (
                <button
                  key={tag}
                  aria-pressed={active.includes(tag)}
                  onClick={() =>
                    select(
                      active.includes(tag)
                        ? active.filter((t) => t !== tag)
                        : [...active, tag],
                    )
                  }
                >
                  {tag}
                </button>
              ))}
            </div>
          </details>
        </div>
        {!!active.length && (
          <div className="selected">
            {active.map((tag) => (
              <button
                key={tag}
                onClick={() => select(active.filter((t) => t !== tag))}
              >
                {tag}
                <X />
              </button>
            ))}
          </div>
        )}
        <span role="status" className="sr-only">
          {items.length} results
        </span>
        {items.length ? (
          <Grid
            key={category + query + active.join()}
            items={items}
            studio={studio}
          />
        ) : (
          <div className="empty">
            <h2>No matching components</h2>
            <button
              className="btn"
              onClick={() => {
                select([]);
                choose("all");
                search("");
              }}
            >
              Clear all filters
            </button>
          </div>
        )}
      </main>
    </Shell>
  );
}
