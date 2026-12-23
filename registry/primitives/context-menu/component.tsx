"use client";
import { type CSSProperties } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import DropdownMenu, { type MenuEntry } from "../dropdown-menu/component";
export type ContextMenuProps = {
  /** Name of the context target. */
  label?: string;
  /** Commands and nested choices with unique IDs. */
  items?: MenuEntry[];
  /** Disable this target. */
  disabled?: boolean;
  /** Report the chosen command or value. */
  onSelect?: (id: string, checked?: boolean) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function ContextMenu({
  label = "Actions",
  items = [],
  disabled = false,
  onSelect = () => {},
  className = "",
  style = {},
}: ContextMenuProps) {
  const reduced = useReducedMotion();
  function open(root: HTMLElement, point?: { x: number; y: number }) {
    root
      .querySelector("button")
      ?.dispatchEvent(new CustomEvent("tx-open-menu", { detail: { point } }));
  }
  return (
    <>
      <style>{`.tx-context-menu{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-context-menu:focus-visible,.tx-context-menu :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-context-menu button{cursor:pointer}
 .tx-context-menu{width:100%}.tx-context-menu .tx-dropdown-menu{max-width:none}.tx-context-menu .tx-dropdown-menu>button{display:flex;justify-content:space-between;align-items:center;width:100%;padding:18px;text-align:left;cursor:context-menu;background:var(--tx-surface);border:1px dashed var(--tx-muted)}.tx-context-menu .tx-dropdown-menu>button:disabled{cursor:default}
 @media(prefers-reduced-motion:reduce){.tx-context-menu,.tx-context-menu *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-context-menu,.tx-context-menu[data-motion=off],[data-motion=off] .tx-context-menu *,.tx-context-menu[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-context-menu " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        onContextMenu={(event) => {
          if (disabled || !items.length) return;
          event.preventDefault();
          open(event.currentTarget, { x: event.clientX, y: event.clientY });
        }}
        onKeyDown={(event) => {
          if (disabled || !items.length) return;
          if (
            event.key === "ContextMenu" ||
            (event.shiftKey && event.key === "F10")
          ) {
            event.preventDefault();
            open(event.currentTarget);
          }
        }}
      >
        <DropdownMenu
          label={label}
          items={items}
          disabled={disabled}
          onSelect={onSelect}
        />
      </div>
    </>
  );
}
export default ContextMenu;
