"use client";
import { floatPanel } from "@/registry/lib/floating";
import { useLayoutEffect } from "react";
import {
  type CSSProperties,
  useState,
  useId,
  useRef,
  useEffect,
  type KeyboardEvent,
} from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type SelectProps = {
  /** Visible field name. */
  label?: string;
  /** Distinct options in order. */
  options?: string[];
  /** Initial selection. */
  defaultValue?: string;
  /** Submitted form name. */
  name?: string;
  /** Receive a committed choice. */
  onValueChange?: (value: string) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Select({
  label = "Trail route",
  options = ["Beacon Hill", "Cedar Pass", "Coastal Path", "North Ridge"],
  defaultValue = options[0] ?? "",
  name = "route",
  onValueChange = () => {},
  className = "",
  style = {},
}: SelectProps) {
  const reduced = useReducedMotion();
  const id = useId(),
    list = id + "-list",
    [value, set] = useState(defaultValue),
    [active, highlight] = useState(-1),
    open = active >= 0;
  const prefix = useRef(""),
    time = useRef(0);
  useEffect(() => {
    if (open)
      document
        .getElementById(list + "-" + active)
        ?.scrollIntoView({ block: "nearest" });
  }, [open, active, list]);
  function close() {
    prefix.current = "";
    highlight(-1);
  }
  function choose(i: number) {
    set(options[i]);
    onValueChange(options[i]);
    close();
  }
  function navigate(e: KeyboardEvent<HTMLButtonElement>) {
    const k = e.key,
      n = options.length;
    if (!n) return;
    if (k === "Escape") {
      close();
      return;
    }
    if (k === "Enter" || k === " ") {
      e.preventDefault();
      if (open) choose(active);
      else highlight(Math.max(0, options.indexOf(value)));
      return;
    }
    if (["ArrowDown", "ArrowUp", "Home", "End"].includes(k)) {
      e.preventDefault();
      prefix.current = "";
      if (k === "Home") highlight(0);
      else if (k === "End") highlight(n - 1);
      else if (!open) highlight(Math.max(0, options.indexOf(value)));
      else highlight((active + (k === "ArrowDown" ? 1 : -1) + n) % n);
      return;
    }
    if (k.length !== 1 || e.altKey || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    prefix.current =
      (Date.now() - time.current < 650 ? prefix.current : "") + k.toLowerCase();
    time.current = Date.now();
    const i = options.findIndex((x) =>
      x.toLowerCase().startsWith(prefix.current),
    );
    if (i >= 0) highlight(i);
  }
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLUListElement>(null);
  useLayoutEffect(() => {
    const anchor = trigger.current,
      overlay = panel.current;
    if (!open || !anchor || !overlay) return;
    const dispose = floatPanel(anchor, overlay, { width: "trigger" });
    return dispose;
  }, [open]);
  return (
    <>
      <style>{`.tx-select{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-select:focus-visible,.tx-select :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-select button{cursor:pointer}
 .tx-select{width:19rem;background:var(--tx-surface);border:1px solid var(--tx-line);border-radius:var(--tx-radius);padding:14px}
.tx-select label{font-size:14px;font-weight:650}
.tx-select button{display:flex;align-items:center;justify-content:space-between;width:100%;margin-top:8px;padding:10px 14px;background:var(--tx-canvas);border:1px solid var(--tx-muted);border-radius:calc(var(--tx-radius)*.7);overflow-wrap:anywhere;text-align:start}
.tx-select span{font-size:19px;line-height:1;transition:transform var(--tx-dur-fast) var(--tx-ease)}
.tx-select [aria-expanded=true] span{transform:rotate(180deg)}
.tx-select ul{margin:8px 0 0;padding:0;list-style:none;max-height:13rem;overflow:auto}
.tx-select li{padding:9px 12px;cursor:pointer;border-inline-start:3px solid transparent;overflow-wrap:anywhere}
.tx-select li:hover,.tx-select li[data-active=true]{background:var(--tx-surface-2)}
.tx-select li[data-active=true]{border-color:var(--tx-accent)}
.tx-select li[aria-selected=true]::after{content:"✓";float:right}
.tx-select ul{background:var(--tx-surface);border:1px solid var(--tx-line);color:var(--tx-ink);border-radius:var(--tx-radius);box-shadow:0 6px 18px var(--tx-glow)} @media(prefers-reduced-motion:reduce){.tx-select,.tx-select *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-select,.tx-select[data-motion=off],[data-motion=off] .tx-select *,.tx-select[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-select " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <label htmlFor={id}>{label}</label>
        <input type="hidden" name={name} value={value} />
        <button
          ref={trigger}
          id={id}
          disabled={!options.length}
          type="button"
          role="combobox"
          aria-label={label}
          aria-expanded={open}
          aria-controls={list}
          aria-activedescendant={
            open && options[active] ? list + "-" + active : undefined
          }
          onBlur={close}
          onKeyDown={navigate}
          onClick={() =>
            open ? close() : highlight(Math.max(0, options.indexOf(value)))
          }
        >
          {value}
          <span aria-hidden="true">⌄</span>
        </button>
        <ul
          ref={panel}
          role="listbox"
          id={list}
          aria-label={label}
          hidden={!open}
        >
          {options.map((item, i) => (
            <li
              role="option"
              key={item}
              id={list + "-" + i}
              aria-selected={value === item}
              data-active={i === active}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
export default Select;
