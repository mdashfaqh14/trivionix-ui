"use client";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

import { useEffect, useId, useMemo, useRef, useState } from "react";

export interface CommandItem {
  group: string;
  label: string;
  /** Shortcut hint shown on the right. */
  kbd?: string;
  onSelect?: () => void;
}

export interface CommandPaletteProps {
  items?: CommandItem[];
  placeholder?: string;
  triggerLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

const DEFAULT_ITEMS: CommandItem[] = [
  { group: "Components", label: "Hold to confirm", kbd: "H" },
  { group: "Components", label: "Magnetic button", kbd: "M" },
  { group: "Components", label: "Split-flap board", kbd: "S" },
  { group: "Components", label: "Card fan", kbd: "F" },
  { group: "Sections", label: "Spotlight bento", kbd: "B" },
  { group: "Sections", label: "Pricing toggle", kbd: "P" },
  { group: "Actions", label: "Copy registry URL", kbd: "⌘C" },
  { group: "Actions", label: "Toggle dark mode", kbd: "⌘D" },
];

const SearchIcon = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

export function CommandPalette({
  items = DEFAULT_ITEMS,
  placeholder = "Type a command or search…",
  triggerLabel = "Search components…",
  style,
  className = "",
}: CommandPaletteProps) {
  const reduced = useReducedMotion();
  const uid = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [announce, setAnnounce] = useState("");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (it) =>
        it.label.toLowerCase().includes(q) ||
        it.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  const open = () => {
    const d = dialog.current;
    if (!d || d.open) return;
    returnTo.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setActive(0);
    d.showModal();
    input.current?.focus();
  };
  const close = () => dialog.current?.open && dialog.current.close();

  const choose = (i: number) => {
    const it = shown[i];
    if (!it) return;
    it.onSelect?.();
    setAnnounce(`Opened ${it.label}`);
    close();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.defaultPrevented ||
        (document.activeElement?.closest("[data-palette]") &&
          !trigger.current?.parentElement?.contains(document.activeElement))
      )
        return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) close();
        else open();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document
      .getElementById(`${uid}-opt-${active}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active, uid]);

  return (
    <div
      data-palette=""
      style={style}
      className={`flex flex-col items-center gap-3 ${className}`}
    >
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K"
        onClick={open}
        className="inline-flex w-full min-w-0 max-w-[280px] items-center gap-3 rounded-xl border border-line bg-surface py-2.5 pl-4 pr-3 text-sm text-muted  duration-[var(--tx-dur-fast)] hover:border-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent"
      >
        <SearchIcon className="h-4 w-4 flex-none" />
        {triggerLabel}
        <span
          aria-hidden="true"
          className="ml-auto rounded-md border border-line px-1.5 py-1 font-mono text-[11px]"
        >
          ⌘K
        </span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {announce}
      </span>

      <dialog
        ref={dialog}
        style={{ animation: reduced ? "none" : undefined }}
        aria-label="Command palette"
        onClose={() => (returnTo.current ?? trigger.current)?.focus()}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-auto mt-[12vh] max-h-[min(460px,calc(100vh-48px))] w-[min(560px,calc(100vw-24px))] overflow-hidden rounded-2xl border border-line bg-surface p-0 text-ink shadow-[0_24px_64px_-24px_color-mix(in_srgb,var(--tx-ink)_45%,transparent)] backdrop:bg-[color-mix(in_srgb,var(--tx-ink)_45%,transparent)] backdrop:backdrop-blur-[2px] open:animate-[txcmdk_var(--tx-dur)_var(--tx-ease)] motion-reduce:open:animate-none"
      >
        <div className="flex items-center gap-2.5 border-b border-line px-4">
          <SearchIcon className="h-[18px] w-[18px] flex-none text-muted" />
          <input
            ref={input}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-autocomplete="list"
            aria-controls={`${uid}-list`}
            aria-activedescendant={
              shown.length ? `${uid}-opt-${active}` : undefined
            }
            aria-label="Search commands"
            placeholder={placeholder}
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" && shown.length) {
                e.preventDefault();
                setActive((a) => (a + 1) % shown.length);
              } else if (e.key === "ArrowUp" && shown.length) {
                e.preventDefault();
                setActive((a) => (a - 1 + shown.length) % shown.length);
              } else if (e.key === "Enter") {
                e.preventDefault();
                choose(active);
              }
            }}
            className="h-[52px] min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted"
          />
        </div>
        <ul
          id={`${uid}-list`}
          role="listbox"
          aria-label="Results"
          className="m-0 max-h-[300px] list-none overflow-y-auto p-1.5"
        >
          {shown.length === 0 && (
            <li
              role="presentation"
              className="p-6 text-center text-sm text-muted"
            >
              No results for “{query}”
            </li>
          )}
          {shown.map((it, i) => {
            const header = it.group !== shown[i - 1]?.group ? it.group : null;
            const selected = i === active;
            return (
              <li key={`${it.group}-${it.label}`} role="none">
                {header && (
                  <div
                    role="presentation"
                    className="px-2.5 pb-1 pt-2.5 font-mono text-[11px] uppercase tracking-[0.06em] text-muted"
                  >
                    {header}
                  </div>
                )}
                <div
                  id={`${uid}-opt-${i}`}
                  role="option"
                  aria-selected={selected}
                  onPointerMove={() => selected || setActive(i)}
                  onClick={() => choose(i)}
                  className={`relative flex cursor-pointer items-center gap-2.5 rounded-[9px] px-3 py-2.5 text-sm ${
                    selected
                      ? "bg-ink/[0.06] before:absolute before:inset-y-[25%] before:left-0 before:w-0.5 before:rounded before:bg-accent"
                      : ""
                  }`}
                >
                  <span>{it.label}</span>
                  {it.kbd && (
                    <kbd className="ml-auto font-mono text-[11px] text-muted">
                      {it.kbd}
                    </kbd>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        <div
          aria-hidden="true"
          className="flex gap-4 border-t border-line px-4 py-2.5 font-mono text-[11px] text-muted"
        >
          <span>↑↓ navigate</span>
          <span>↵ open</span>
          <span>esc close</span>
        </div>
      </dialog>
      <style>{`@keyframes txcmdk{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}

export default CommandPalette;
