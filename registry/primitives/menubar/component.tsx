"use client";
import { type CSSProperties, useRef, useLayoutEffect } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import DropdownMenu, { type MenuEntry } from "../dropdown-menu/component";
export type MenubarProps = {
  /** Name of this menubar. */
  label?: string;
  /** Ordered groups with unique labels and command IDs. */
  groups?: { label: string; items: MenuEntry[]; disabled?: boolean }[];
  /** Report actions and updated choices. */
  onSelect?: (id: string, checked?: boolean) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Menubar({
  label = "Commands",
  groups = [],
  onSelect = () => {},
  className = "",
  style = {},
}: MenubarProps) {
  const reduced = useReducedMotion();
  const host = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!host.current) return;
    const root = host.current;
    const buttons = Array.from(
      root.querySelectorAll<HTMLButtonElement>(".tx-dropdown-menu>button"),
    );
    function enter(button: HTMLButtonElement) {
      buttons.forEach((b) => (b.tabIndex = b === button ? 0 : -1));
    }
    function focus(e: FocusEvent) {
      const target = e.target as HTMLButtonElement;
      if (buttons.includes(target)) enter(target);
    }
    function move(button: HTMLButtonElement, open: boolean) {
      button.focus();
      if (open && button.getAttribute("aria-disabled") !== "true")
        button.dispatchEvent(new CustomEvent("tx-open-menu"));
    }
    let last = 0,
      prefix = "";
    function key(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const target = e.target as HTMLButtonElement;
      const i = buttons.findIndex((b) => b.parentElement?.contains(target));
      if (i < 0) return;
      const top = buttons[i] === target;
      const open = buttons[i].getAttribute("aria-expanded") === "true";
      let next;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        if (
          !top &&
          (e.key === "ArrowRight"
            ? target.hasAttribute("aria-haspopup")
            : target.matches("[role=menu] [role=menu] button"))
        )
          return;
        next =
          buttons[
            (i + (e.key === "ArrowRight" ? 1 : -1) + buttons.length) %
              buttons.length
          ];
      } else if (top) {
        if (e.key === "Home") next = buttons[0];
        else if (e.key === "End") next = buttons.at(-1);
        else if (e.key.length === 1 && e.key !== " ") {
          const order = buttons.slice(i + 1).concat(buttons.slice(0, i + 1));
          prefix =
            (e.timeStamp - last > 650 ? "" : prefix) + e.key.toLowerCase();
          last = e.timeStamp;
          const match = () =>
            order.find((b) =>
              b.textContent?.trim().toLowerCase().startsWith(prefix),
            );
          next = match();
          if (!next) {
            prefix = e.key.toLowerCase();
            next = match();
          }
        }
      }
      if (next) {
        e.preventDefault();
        e.stopPropagation();
        move(next, open);
      }
    }
    function pointer(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      const button = (e.target as Element).closest<HTMLButtonElement>(
        ".tx-dropdown-menu>button",
      );
      if (
        button &&
        button.getAttribute("aria-disabled") !== "true" &&
        button.getAttribute("aria-expanded") === "false" &&
        buttons.some((b) => b.getAttribute("aria-expanded") === "true")
      )
        move(button, true);
    }
    root.addEventListener("keydown", key, true);
    root.addEventListener("focusin", focus);
    root.addEventListener("pointerover", pointer);
    return () => {
      root.removeEventListener("keydown", key, true);
      root.removeEventListener("focusin", focus);
      root.removeEventListener("pointerover", pointer);
    };
  }, [groups]);
  if (!groups.length) return null;
  return (
    <>
      <style>{`.tx-menubar{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-menubar:focus-visible,.tx-menubar :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-menubar button{cursor:pointer}
 .tx-menubar{width:100%;display:flex;gap:3px;align-items:center;flex-wrap:wrap;background:var(--tx-surface);border:1px solid var(--tx-line);border-radius:var(--tx-radius);padding:5px}.tx-menubar .tx-dropdown-menu{width:auto}.tx-menubar .tx-dropdown-menu>button{background:transparent;padding:8px 12px}.tx-menubar .tx-dropdown-menu>button:after{display:none}.tx-menubar .tx-dropdown-menu>button[aria-expanded=true]{background:var(--tx-ink);color:var(--tx-surface)}
 @media(prefers-reduced-motion:reduce){.tx-menubar,.tx-menubar *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-menubar,.tx-menubar[data-motion=off],[data-motion=off] .tx-menubar *,.tx-menubar[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-menubar " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        role="menubar"
        ref={host}
        aria-label={label}
      >
        {groups.map(({ label, items, disabled }, i) => (
          <DropdownMenu
            key={label}
            label={label}
            items={items}
            disabled={disabled}
            menuBarIndex={i === 0 ? 0 : -1}
            onSelect={onSelect}
          />
        ))}
      </div>
    </>
  );
}
export default Menubar;
