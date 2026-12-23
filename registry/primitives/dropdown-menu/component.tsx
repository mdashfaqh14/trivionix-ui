"use client";
import { floatPanel, stopFloating } from "@/registry/lib/floating";
import { useLayoutEffect } from "react";
import { type CSSProperties, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
export type MenuEntry = {
  id: string;
  label: string;
  disabled?: boolean;
  children?: MenuEntry[];
  type?: "checkbox" | "radio";
  group?: string;
  checked?: boolean;
};
export type DropdownMenuProps = {
  /** Menu button name. */
  label?: string;
  /** Nested entries with unique IDs, initial check states and radio group names. */
  items?: MenuEntry[];
  /** Disable the menu trigger. */
  disabled?: boolean;
  /** Set to a roving tab index when the trigger belongs to a menubar. */
  menuBarIndex?: 0 | -1;
  /** Start expanded without moving focus. */
  defaultOpen?: boolean;
  /** Report an action or updated choice. */
  onSelect?: (id: string, checked?: boolean) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function DropdownMenu({
  label = "Menu",
  items = [],
  disabled = false,
  defaultOpen = false,
  menuBarIndex = undefined,
  onSelect = () => {},
  className = "",
  style = {},
}: DropdownMenuProps) {
  const reduced = useReducedMotion();
  const host = useRef<HTMLDivElement>(null),
    expanded = defaultOpen && !disabled && items.length > 0;
  useLayoutEffect(() => {
    if (!host.current) return;
    const root = host.current;
    const trigger = root.querySelector("button")!;
    const children = (menu: Element) =>
      Array.from(
        menu.querySelectorAll<HTMLButtonElement>(
          ":scope > [role=none] > button",
        ),
      );
    function collapse(button: Element, restore = false) {
      const menu = button.nextElementSibling as HTMLElement;
      menu.querySelectorAll("[aria-expanded=true]").forEach((b) => {
        b.setAttribute("aria-expanded", "false");
        stopFloating(b.nextElementSibling as HTMLElement);
        (b.nextElementSibling as HTMLElement).hidden = true;
      });
      stopFloating(menu);
      menu.hidden = true;
      button.setAttribute("aria-expanded", "false");
      if (restore) (button as HTMLElement).focus();
    }
    function open(
      button: HTMLButtonElement,
      last = false,
      point?: { x: number; y: number },
    ) {
      if (button.disabled || button.getAttribute("aria-disabled") === "true")
        return;
      const menu = button.nextElementSibling as HTMLElement;
      menu.hidden = false;
      floatPanel(button, menu, {
        placement: button === trigger ? "bottom" : "end",
        point,
        width: 205,
      });
      button.setAttribute("aria-expanded", "true");
      children(menu)
        .at(last ? -1 : 0)
        ?.focus();
    }
    function click(e: MouseEvent) {
      const button = (e.target as Element).closest<HTMLButtonElement>("button");
      if (
        !button ||
        button.disabled ||
        button.getAttribute("aria-disabled") === "true"
      )
        return;
      if (button.hasAttribute("aria-haspopup")) {
        if (button.getAttribute("aria-expanded") === "true")
          collapse(button, true);
        else open(button);
        return;
      }
      let checked: boolean | undefined;
      if (button.hasAttribute("aria-checked")) {
        const radio = button.getAttribute("role") === "menuitemradio";
        if (radio)
          root
            .querySelectorAll<HTMLButtonElement>("[role=menuitemradio]")
            .forEach((other) => {
              if (other.dataset.group === button.dataset.group)
                other.setAttribute("aria-checked", "false");
            });
        checked = radio || button.getAttribute("aria-checked") !== "true";
        button.setAttribute("aria-checked", String(checked));
      } else collapse(trigger, true);
      onSelect(button.dataset.id!, checked);
    }
    let prefix = "",
      lastKey = 0;
    function key(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const button = e.target as HTMLButtonElement;
      if (button === trigger) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          open(trigger, e.key === "ArrowUp");
        } else if (e.key === "Escape") collapse(trigger, true);
        return;
      }
      const menu = button.closest("[role=menu]");
      if (!menu) return;
      const parent = menu.previousElementSibling!;
      const group = children(menu),
        i = group.indexOf(button);
      if (e.key === "Tab") {
        if (e.shiftKey) collapse(trigger, true);
        return;
      }
      switch (e.key) {
        case "Escape":
          collapse(parent, true);
          break;
        case "ArrowLeft":
          if (parent !== trigger) collapse(parent, true);
          break;
        case "ArrowRight":
          if (button.hasAttribute("aria-haspopup")) open(button);
          break;
        case "ArrowUp":
          group[(i + group.length - 1) % group.length].focus();
          break;
        case "ArrowDown":
          group[(i + 1) % group.length].focus();
          break;
        case "Home":
          group[0].focus();
          break;
        case "End":
          group[group.length - 1].focus();
          break;
        default:
          if (e.key.length !== 1 || e.key === " ") return;
          prefix =
            (e.timeStamp - lastKey > 650 ? "" : prefix) + e.key.toLowerCase();
          lastKey = e.timeStamp;
          const order = group.slice(i + 1).concat(group.slice(0, i + 1));
          const match = () =>
            order.find((b) =>
              b.textContent?.trim().toLowerCase().startsWith(prefix),
            );
          let hit = match();
          if (!hit) {
            prefix = e.key.toLowerCase();
            hit = match();
          }
          hit?.focus();
      }
      e.preventDefault();
    }
    function focus(e: FocusEvent) {
      const target = e.target as Element;
      root.querySelectorAll("[aria-expanded=true]").forEach((parent) => {
        if (
          parent !== trigger &&
          parent !== target &&
          !parent.nextElementSibling?.contains(target)
        )
          collapse(parent);
      });
    }
    function outside(e: Event) {
      if (!root.contains(e.target as Node)) collapse(trigger);
    }
    const initial = trigger.nextElementSibling as HTMLElement;
    if (!initial.hidden) floatPanel(trigger, initial, { width: 205 });
    function requestOpen(event: Event) {
      if (!initial.hidden) collapse(trigger);
      open(trigger, false, (event as CustomEvent).detail?.point);
    }
    trigger.addEventListener("tx-open-menu", requestOpen);
    root.addEventListener("click", click);
    root.addEventListener("keydown", key);
    root.addEventListener("focusin", focus);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      root.querySelectorAll<HTMLElement>("[role=menu]").forEach(stopFloating);
      trigger.removeEventListener("tx-open-menu", requestOpen);
      root.removeEventListener("click", click);
      root.removeEventListener("keydown", key);
      root.removeEventListener("focusin", focus);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [onSelect]);
  function render(entries: MenuEntry[], name: string, open = false): ReactNode {
    return (
      <div role="menu" aria-label={name} hidden={!open}>
        {entries.map((item) => {
          const submenu = item.children?.length ? item.children : null;
          return (
            <div role="none" key={item.id}>
              <button
                type="button"
                tabIndex={-1}
                role={
                  item.type === "checkbox"
                    ? "menuitemcheckbox"
                    : item.type === "radio"
                      ? "menuitemradio"
                      : "menuitem"
                }
                aria-checked={item.type ? !!item.checked : undefined}
                data-id={item.id}
                data-group={item.group}
                aria-disabled={item.disabled || undefined}
                aria-haspopup={submenu ? "menu" : undefined}
                aria-expanded={submenu ? false : undefined}
              >
                {item.label}
              </button>
              {submenu && render(submenu, item.label)}
            </div>
          );
        })}
      </div>
    );
  }
  return (
    <>
      <style>{`.tx-dropdown-menu{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-dropdown-menu:focus-visible,.tx-dropdown-menu :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-dropdown-menu button{cursor:pointer}
 .tx-dropdown-menu{width:100%;max-width:18rem}.tx-dropdown-menu button{padding:9px 12px;overflow-wrap:anywhere}.tx-dropdown-menu>button{background:var(--tx-surface-2);border-radius:var(--tx-radius);font-weight:600}.tx-dropdown-menu>button:after{content:"";display:inline-block;margin:0 2px 3px 12px;width:6px;height:6px;border-right:2px solid;border-bottom:2px solid;transform:rotate(45deg)}.tx-dropdown-menu [role=menu]{margin-top:6px;padding:6px;border:1px solid var(--tx-line);border-radius:var(--tx-radius);background:var(--tx-surface)}.tx-dropdown-menu [role=menu] [role=menu]{margin:2px 0 5px 14px;border-left:2px solid var(--tx-accent);background:var(--tx-canvas)}.tx-dropdown-menu [role=menu] button{display:flex;text-align:left;align-items:center;gap:8px;border-radius:var(--tx-radius);width:100%}.tx-dropdown-menu [role=menu] button:hover,.tx-dropdown-menu [role=menu] button:focus{background:var(--tx-surface-2)}.tx-dropdown-menu [role=menu] [aria-haspopup]:after{content:"";margin-left:auto;width:7px;height:7px;border-right:2px solid;border-top:2px solid;transform:rotate(45deg)}.tx-dropdown-menu [role=menu] [aria-expanded=true]:after{transform:rotate(135deg)}.tx-dropdown-menu [aria-checked]:before{content:"";width:14px;height:14px;flex:none;border:1px solid var(--tx-muted)}.tx-dropdown-menu [role=menuitemradio]:before{border-radius:50%}.tx-dropdown-menu [aria-checked=true]:before{background:var(--tx-accent);box-shadow:inset 0 0 0 3px var(--tx-surface);border-color:var(--tx-ink)}.tx-dropdown-menu button:disabled,.tx-dropdown-menu [aria-disabled=true]{cursor:default;color:var(--tx-muted)}
.tx-dropdown-menu [role=menu]{color:var(--tx-ink);box-shadow:0 6px 18px var(--tx-glow)} @media(prefers-reduced-motion:reduce){.tx-dropdown-menu,.tx-dropdown-menu *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-dropdown-menu,.tx-dropdown-menu[data-motion=off],[data-motion=off] .tx-dropdown-menu *,.tx-dropdown-menu[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-dropdown-menu " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        ref={host}
        role={menuBarIndex === undefined ? undefined : "none"}
      >
        <button
          type="button"
          aria-haspopup="menu"
          role={menuBarIndex === undefined ? undefined : "menuitem"}
          tabIndex={menuBarIndex}
          aria-disabled={
            (menuBarIndex !== undefined && (disabled || !items.length)) ||
            undefined
          }
          disabled={menuBarIndex === undefined && (disabled || !items.length)}
          aria-expanded={expanded}
        >
          {label}
        </button>
        {render(items, label, expanded)}
      </div>
    </>
  );
}
export default DropdownMenu;
