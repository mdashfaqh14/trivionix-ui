"use client";
import { type CSSProperties, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type ListProps = {
  /** Accessible list name. */
  label?: string;
  /** Make the default items static. */
  readOnly?: boolean;
  /** Custom Item elements to replace the default rows. */
  children?: ReactNode;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function List({
  label = "Departure tasks",
  readOnly = false,
  children = undefined,
  className = "",
  style = {},
}: ListProps) {
  const reduced = useReducedMotion();

  return (
    <>
      <style>{`.tx-list{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-list:focus-visible,.tx-list :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-list button{cursor:pointer}
 .tx-list{width:24rem;list-style:none;margin:0;padding:0;border:1px solid var(--tx-line);border-radius:var(--tx-radius)}
.tx-list li+li{border-top:1px solid var(--tx-line)}
.tx-list li>*{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:10px;text-align:start;width:100%;padding:13px 10px;overflow-wrap:anywhere}
.tx-list li span{color:var(--tx-muted);font:500 12px var(--tx-font-mono);font-variant-numeric:tabular-nums;max-width:9ch}
.tx-list strong{font-weight:550;min-width:0}
.tx-list button:hover{background:var(--tx-surface)}
.tx-list [aria-pressed=true] strong{text-decoration:line-through;text-decoration-thickness:2px;text-decoration-color:var(--tx-accent)}
.tx-list button span:first-child{transition:transform var(--tx-dur-fast) var(--tx-ease)}
.tx-list button:active span:first-child{transform:scale(.9)}
 @media(prefers-reduced-motion:reduce){.tx-list,.tx-list *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-list,.tx-list[data-motion=off],[data-motion=off] .tx-list *,.tx-list[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <ul
        className={"tx-list " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        aria-label={label}
      >
        {children ??
          ["Check tide notes", "Pack filters", "Log mileage"].map((task, i) => (
            <Item
              key={task}
              leading={"0" + (i + 1)}
              trailing={["5 min", "12 min", "3 min"][i]}
              readOnly={readOnly}
              defaultDone={!readOnly && i === 1}
            >
              {task}
            </Item>
          ))}
      </ul>
    </>
  );
}
export default List;

export type ItemProps = {
  /** Main label. */
  children?: ReactNode;
  /** Leading content such as a number. */
  leading?: ReactNode;
  /** Trailing metadata. */
  trailing?: ReactNode;
  /** Start in the complete state. */
  defaultDone?: boolean;
  /** Render as static content. */
  readOnly?: boolean;
  /** Receive completion changes. */
  onDoneChange?: (done: boolean) => void;
  /** Additional row classes. */
  className?: string;
  /** Row style overrides. */
  style?: CSSProperties;
};
export function Item({
  children = "Check tide notes",
  leading = null,
  trailing = null,
  defaultDone = false,
  readOnly = false,
  onDoneChange = () => {},
  className = "",
  style = {},
}: ItemProps) {
  const [done, set] = useState(defaultDone);
  const row = (
    <>
      <span>{leading}</span>
      <strong>{children}</strong>
      <span>{trailing}</span>
    </>
  );
  return (
    <li className={className} style={style}>
      {readOnly ? (
        <div>{row}</div>
      ) : (
        <button
          type="button"
          aria-pressed={done}
          onClick={() => {
            set(!done);
            onDoneChange(!done);
          }}
        >
          {row}
        </button>
      )}
    </li>
  );
}
