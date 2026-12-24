"use client";
import { type CSSProperties, useId, useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import { floatPanel } from "@/registry/lib/floating";
export type NavigationMenuProps = {
  /** Accessible navigation name. */
  label?: string;
  /** Disclosure buttons with titled lists of destinations. */
  sections?: {
    label: string;
    disabled?: boolean;
    groups: { title: string; links: { label: string; href: string }[] }[];
  }[];
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function NavigationMenu({
  label = "Navigation",
  sections = [],
  className = "",
  style = {},
}: NavigationMenuProps) {
  const reduced = useReducedMotion();
  const id = useId(),
    host = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!host.current) return;
    const root = host.current;
    const triggers = Array.from(
      root.querySelectorAll<HTMLButtonElement>(
        ":scope>ul>li>button:not(:disabled)",
      ),
    );
    let active: HTMLButtonElement | null = null,
      dispose: (() => void) | undefined;
    function close() {
      if (!active) return;
      dispose?.();
      (active.nextElementSibling as HTMLElement).hidden = true;
      active.setAttribute("aria-expanded", "false");
      active = null;
    }
    function open(button: HTMLButtonElement) {
      if (active === button) return;
      close();
      active = button;
      const panel = button.nextElementSibling as HTMLElement;
      button.setAttribute("aria-expanded", "true");
      panel.hidden = false;
      dispose = floatPanel(button, panel, { width: 440 });
    }
    function click(event: MouseEvent) {
      const target = event.target as Element;
      if (target.closest("a")) {
        close();
        return;
      }
      const button = target.closest("button");
      if (!button || !triggers.includes(button)) return;
      if (active === button) close();
      else open(button);
    }
    function key(event: KeyboardEvent) {
      const target = event.target as HTMLButtonElement;
      if (event.key === "Escape" && active) {
        event.preventDefault();
        const trigger = active;
        close();
        trigger.focus();
        return;
      }
      const i = triggers.indexOf(target);
      if (i < 0) return;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        open(target);
        target.nextElementSibling?.querySelector("a")?.focus();
        return;
      }
      const next = (
        {
          Home: 0,
          End: triggers.length - 1,
          ArrowLeft: (i + triggers.length - 1) % triggers.length,
          ArrowRight: (i + 1) % triggers.length,
        } as Record<string, number>
      )[event.key];
      if (next !== undefined) {
        event.preventDefault();
        close();
        triggers[next].focus();
      }
    }
    function outside(event: Event) {
      if (!root.contains(event.target as Node)) close();
    }
    root.addEventListener("click", click);
    root.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      close();
      root.removeEventListener("click", click);
      root.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [sections]);
  return (
    <>
      <style>{`.tx-navigation-menu{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-navigation-menu:focus-visible,.tx-navigation-menu :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-navigation-menu button{cursor:pointer}
 .tx-navigation-menu ul{list-style:none;margin:0;padding:0}.tx-navigation-menu>ul{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.tx-navigation-menu button{padding:10px 12px;border-radius:var(--tx-radius);background:var(--tx-surface)}.tx-navigation-menu button:disabled{color:var(--tx-muted);cursor:default}.tx-navigation-menu button:after{content:"";display:inline-block;margin:0 2px 3px 12px;width:7px;height:7px;border-right:1px solid;border-bottom:1px solid;transform:rotate(45deg);transition:transform var(--tx-dur-fast) var(--tx-ease)}.tx-navigation-menu [aria-expanded=true]{background:var(--tx-ink);color:var(--tx-surface)}.tx-navigation-menu [aria-expanded=true]:after{transform:rotate(225deg)}.tx-navigation-menu li>div:not([hidden]){background:var(--tx-canvas);color:var(--tx-ink);border:1px solid var(--tx-line);border-radius:var(--tx-radius);box-shadow:0 6px 18px var(--tx-glow);padding:14px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,135px),1fr));gap:16px;overflow-wrap:anywhere}.tx-navigation-menu strong{font-size:14px;color:var(--tx-muted)}.tx-navigation-menu a{display:block;margin:5px 0;padding-block:5px;text-decoration:underline;text-underline-offset:4px;color:inherit}.tx-navigation-menu a:hover{text-decoration-thickness:2px}
 @media(prefers-reduced-motion:reduce){.tx-navigation-menu,.tx-navigation-menu *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-navigation-menu,.tx-navigation-menu[data-motion=off],[data-motion=off] .tx-navigation-menu *,.tx-navigation-menu[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <nav
        className={"tx-navigation-menu " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        ref={host}
        aria-label={label}
      >
        <ul>
          {sections.map(({ label, disabled, groups }, i) => (
            <li key={label}>
              <button
                type="button"
                disabled={disabled}
                aria-expanded="false"
                aria-controls={id + i}
              >
                {label}
              </button>
              <div id={id + i} hidden>
                {groups.map((g) => (
                  <section key={g.title}>
                    <strong>{g.title}</strong>
                    <ul>
                      {g.links.map((l) => (
                        <li key={l.href}>
                          <a href={l.href}>{l.label}</a>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
export default NavigationMenu;
