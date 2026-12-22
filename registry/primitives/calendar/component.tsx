"use client";
import { type CSSProperties, useState, useRef, useLayoutEffect } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
const stamp = (day: Date) => day.toISOString().slice(0, 10);
const date = (iso: string) => new Date(iso + "T00:00:00Z");
function month(day: Date, delta: number) {
  const y = day.getUTCFullYear(),
    m = day.getUTCMonth() + delta;
  return new Date(
    Date.UTC(
      y,
      m,
      Math.min(day.getUTCDate(), new Date(Date.UTC(y, m + 1, 0)).getUTCDate()),
    ),
  );
}
const monthName = (day: Date) =>
  day.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
function move(day: Date, key: string) {
  const offset = day.getUTCDay();
  const steps: Record<string, number> = {
    ArrowRight: 1,
    ArrowLeft: -1,
    ArrowUp: -7,
    ArrowDown: 7,
    Home: -offset,
    End: 6 - offset,
  };
  if (key === "PageUp" || key === "PageDown")
    return month(day, key === "PageUp" ? -1 : 1);
  if (Object.hasOwn(steps, key))
    return new Date(day.getTime() + steps[key] * 86400000);
}
function days(day: Date) {
  const y = day.getUTCFullYear(),
    m = day.getUTCMonth();
  const start = new Date(Date.UTC(y, m, 1)).getUTCDay(),
    length = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return Array.from({ length: Math.ceil((start + length) / 7) }, (_, week) =>
    Array.from({ length: 7 }, (_, weekday) => {
      const n = week * 7 + weekday - start + 1;
      return n < 1 || n > length ? "" : stamp(new Date(Date.UTC(y, m, n)));
    }),
  );
}
export type CalendarProps = {
  /** Initial focus date, in YYYY-MM-DD format. */
  start?: string;
  /** Select two ordered endpoints. */
  range?: boolean;
  /** Initial ISO date or ordered pair. */
  defaultValue?: string[];
  /** Disable all navigation and selection. */
  disabled?: boolean;
  /** Move focus into the calendar on mount. */
  autoFocus?: boolean;
  /** Receive a new single date or range. */
  onValueChange?: (dates: string[]) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Calendar({
  start = "2027-06-12",
  range = false,
  defaultValue = [],
  disabled = false,
  autoFocus = false,
  onValueChange = () => {},
  className = "",
  style = {},
}: CalendarProps) {
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState(defaultValue),
    [cursor, setCursor] = useState(() => date(defaultValue[0] || start));
  const active = useRef<HTMLButtonElement>(null),
    focus = useRef(autoFocus);
  useLayoutEffect(() => {
    if (focus.current) {
      active.current?.focus();
      focus.current = false;
    }
  }, [cursor]);
  function select(iso: string) {
    const next =
      range && selected.length === 1 ? [selected[0], iso].sort() : [iso];
    setCursor(date(iso));
    setSelected(next);
    onValueChange(next);
  }
  return (
    <>
      <style>{`.tx-calendar{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-calendar:focus-visible,.tx-calendar :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-calendar button{cursor:pointer}
 .tx-calendar{width:20rem;padding:10px;border-radius:var(--tx-radius);border:1px solid var(--tx-line);background:var(--tx-surface);font-variant-numeric:tabular-nums}
.tx-calendar header{display:flex;justify-content:space-between;align-items:center;gap:6px;font-weight:650}
.tx-calendar table{width:100%;table-layout:fixed;border-spacing:0;border-collapse:collapse}
.tx-calendar th{font:500 12px var(--tx-font-mono);padding:8px 0;color:var(--tx-muted)}
.tx-calendar td{padding:1px}
.tx-calendar button{font:inherit;padding:0;border:0;background:transparent;color:inherit;display:block;width:100%;height:36px;border-radius:calc(var(--tx-radius)*.6)}
.tx-calendar header button{width:36px;font-size:21px}
.tx-calendar button:hover{background:var(--tx-surface-2)}
.tx-calendar button[aria-pressed=true]{background:var(--tx-ink);color:var(--tx-surface)}
.tx-calendar button[data-edge=true]{background:var(--tx-accent);color:var(--tx-accent-ink)}
.tx-calendar button:focus-visible{outline-offset:-2px;box-shadow:inset 0 0 0 4px var(--tx-surface)}
.tx-calendar button:not(:disabled):active{transform:scale(.94)}
.tx-calendar button{transition:transform var(--tx-dur-fast) var(--tx-ease)}
.tx-calendar button:disabled{cursor:not-allowed}

 @media(prefers-reduced-motion:reduce){.tx-calendar,.tx-calendar *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-calendar,.tx-calendar[data-motion=off],[data-motion=off] .tx-calendar *,.tx-calendar[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-calendar " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <header>
          <button
            type="button"
            disabled={disabled}
            aria-label="Previous month"
            onClick={() => setCursor(month(cursor, -1))}
          >
            ‹
          </button>
          <span aria-live="polite">{monthName(cursor)}</span>
          <button
            type="button"
            disabled={disabled}
            aria-label="Next month"
            onClick={() => setCursor(month(cursor, 1))}
          >
            ›
          </button>
        </header>
        <table aria-label={monthName(cursor)}>
          <thead>
            <tr>
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((name) => (
                <th scope="col" key={name}>
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days(cursor).map((week, i) => (
              <tr key={i}>
                {week.map((iso, j) => {
                  const current = iso === stamp(cursor),
                    edge = selected.includes(iso);
                  return (
                    <td key={j}>
                      {iso && (
                        <button
                          type="button"
                          disabled={disabled}
                          ref={current ? active : undefined}
                          tabIndex={current ? 0 : -1}
                          aria-label={iso}
                          aria-pressed={
                            edge ||
                            (selected.length === 2 &&
                              iso > selected[0] &&
                              iso < selected[1])
                          }
                          data-edge={edge}
                          onClick={() => select(iso)}
                          onKeyDown={(e) => {
                            const day = move(date(iso), e.key);
                            if (day) {
                              e.preventDefault();
                              focus.current = true;
                              setCursor(day);
                            }
                          }}
                        >
                          {iso.slice(-2)}
                        </button>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
export default Calendar;
