"use client";
import { floatPanel } from "@/registry/lib/floating";
import { useLayoutEffect } from "react";
import {
  type CSSProperties,
  useState,
  useRef,
  useId,
  useEffect,
  type KeyboardEvent,
} from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
async function searchTeams(query: string) {
  await new Promise((resolve) => setTimeout(resolve, 120));
  return ["Alpine", "Coastal", "Forest", "River"].filter((team) =>
    team.toLowerCase().includes(query.toLowerCase()),
  );
}
export type ComboboxProps = {
  /** External directory availability. */
  availability?: "ready" | "loading" | "error";
  /** Visible label. */
  label?: string;
  /** Allow multiple teams. */
  multiple?: boolean;
  /** Submitted field name for each choice. */
  name?: string;
  /** Return distinct team names asynchronously. */
  loadOptions?: (query: string) => Promise<string[]>;
  /** Receive the new selection. */
  onValueChange?: (choices: string[]) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Combobox({
  availability = "ready",
  label = "Field crews",
  multiple = true,
  name = "crew",
  loadOptions = searchTeams,
  onValueChange = () => {},
  className = "",
  style = {},
}: ComboboxProps) {
  const reduced = useReducedMotion();
  const id = useId(),
    list = id + "-list",
    field = useRef<HTMLInputElement>(null),
    revision = useRef(0);
  const [selected, setSelected] = useState<string[]>([]),
    [items, setItems] = useState<string[]>([]),
    [active, highlight] = useState(0),
    [open, setOpen] = useState(false),
    [query, setQuery] = useState(""),
    [status, setStatus] = useState("");
  useEffect(() => {
    if (open && items[active])
      document
        .getElementById(list + "-" + active)
        ?.scrollIntoView({ block: "nearest" });
  }, [list, active, items, open]);
  function close() {
    revision.current++;
    setOpen(false);
  }
  function toggle(team: string) {
    const next = selected.includes(team)
      ? selected.filter((t) => t !== team)
      : multiple
        ? [...selected, team]
        : [team];
    setSelected(next);
    onValueChange(next);
    setQuery("");
    close();
  }
  async function search(input: string) {
    const current = ++revision.current;
    setQuery(input);
    setOpen(true);
    setStatus("Searching…");
    setItems([]);
    highlight(0);
    try {
      const result = await loadOptions(input);
      if (revision.current !== current) return;
      setItems(result);
      setStatus(
        result.length ? result.length + " available" : "No teams found",
      );
    } catch {
      if (revision.current === current) setStatus("Search failed. Try again.");
    }
  }
  function navigate(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Escape") {
      close();
      return;
    }
    if (e.key === "Backspace" && !query && selected.length) {
      toggle(selected[selected.length - 1]);
      return;
    }
    if (e.key === "Enter" && open) {
      e.preventDefault();
      if (items[active]) toggle(items[active]);
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (availability === "ready" && !open) search(query);
      else if (items.length)
        highlight(
          (active + (e.key === "ArrowDown" ? 1 : -1) + items.length) %
            items.length,
        );
    }
  }
  const panel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const anchor = field.current?.parentElement,
      overlay = panel.current;
    if (!open || !anchor || !overlay) return;
    const dispose = floatPanel(anchor, overlay, { width: "trigger" });
    return dispose;
  }, [open]);
  return (
    <>
      <style>{`.tx-combobox{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-combobox:focus-visible,.tx-combobox :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-combobox button{cursor:pointer}
 .tx-combobox{width:22rem;background:var(--tx-surface);padding:16px;border-radius:var(--tx-radius);border:1px solid var(--tx-line)}
.tx-combobox label{font-size:14px;font-weight:650}
.tx-combobox>div:first-of-type{display:flex;align-items:center;gap:6px;flex-wrap:wrap;border:1px solid var(--tx-muted);padding:8px;border-radius:calc(var(--tx-radius)*.7);margin-top:8px}
.tx-combobox span{min-width:0}
.tx-combobox button{border-radius:calc(var(--tx-radius)*.5);padding:6px 10px;background:var(--tx-ink);color:var(--tx-surface);overflow-wrap:anywhere;font-size:13px;transition:transform var(--tx-dur-fast) var(--tx-ease)}
.tx-combobox button:hover{transform:translateY(-1px)}
.tx-combobox input[type=text]{font-size:16px;flex:1;min-width:min(100%,8rem);width:100%;padding:4px;background:transparent}
.tx-combobox input::placeholder{color:var(--tx-muted);opacity:1}
.tx-combobox [role=status]{color:var(--tx-muted);font-size:13px}
.tx-combobox [role=status]:not(:empty){padding:10px 0 4px}
.tx-combobox ul{padding:0;margin:0;list-style:none;max-height:12rem;overflow:auto}
.tx-combobox li{padding:9px 12px;cursor:pointer;overflow-wrap:anywhere;border-inline-start:3px solid transparent}
.tx-combobox li:hover,.tx-combobox li[data-active=true]{background:var(--tx-surface-2)}
.tx-combobox li[data-active=true]{border-color:var(--tx-accent)}
.tx-combobox li[aria-selected=true]::after{content:"✓";float:right}
.tx-combobox [data-tx-floating]{padding:4px 8px;background:var(--tx-surface);border:1px solid var(--tx-line);color:var(--tx-ink);border-radius:var(--tx-radius);box-shadow:0 6px 18px var(--tx-glow)} @media(prefers-reduced-motion:reduce){.tx-combobox,.tx-combobox *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-combobox,.tx-combobox[data-motion=off],[data-motion=off] .tx-combobox *,.tx-combobox[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-combobox " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <label htmlFor={id}>{label}</label>
        <div>
          {selected.map((team) => (
            <span key={team}>
              <input type="hidden" name={name} value={team} />
              <button
                type="button"
                aria-label={"Remove " + team}
                onClick={() => {
                  toggle(team);
                  field.current?.focus();
                }}
              >
                {team} ×
              </button>
            </span>
          ))}
          <input
            type="text"
            ref={field}
            id={id}
            role="combobox"
            aria-autocomplete="list"
            autoComplete="off"
            placeholder="Find a team"
            value={query}
            aria-expanded={open}
            aria-controls={list}
            aria-activedescendant={
              open && items[active] ? list + "-" + active : undefined
            }
            readOnly={availability !== "ready"}
            aria-busy={availability === "loading"}
            aria-disabled={availability === "loading"}
            aria-invalid={availability === "error"}
            onFocus={() => {
              if (availability === "ready") search(query);
            }}
            onClick={() => {
              if (availability === "ready" && !open) search(query);
            }}
            onBlur={close}
            onChange={(e) => search(e.target.value)}
            onKeyDown={availability === "ready" ? navigate : undefined}
          />
        </div>
        <div ref={panel}>
          <div role="status">
            {availability === "loading"
              ? "Searching…"
              : availability === "error"
                ? "Directory unavailable"
                : open
                  ? status
                  : ""}
          </div>
          <ul
            role="listbox"
            id={list}
            aria-label={label}
            aria-multiselectable={multiple}
            hidden={!open}
          >
            {items.map((item, i) => (
              <li
                key={item}
                role="option"
                aria-selected={selected.includes(item)}
                data-active={active === i}
                id={list + "-" + i}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => toggle(item)}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
export default Combobox;
