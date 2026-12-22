"use client";
import {
  type CSSProperties,
  useState,
  useSyncExternalStore,
  useRef,
  useLayoutEffect,
} from "react";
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
function subscribe(change: () => void) {
  window.addEventListener("languagechange", change);
  return () => window.removeEventListener("languagechange", change);
}
export function useCalendarLocale(locale?: string) {
  const browser = useSyncExternalStore(
    subscribe,
    () => navigator.language,
    () => "en-US",
  );
  return locale || browser;
}
function firstWeekday(locale: string) {
  const info = new Intl.Locale(locale) as Intl.Locale & {
    weekInfo?: { firstDay: number };
    getWeekInfo?: () => { firstDay: number };
  };
  return ((info.getWeekInfo?.() ?? info.weekInfo)?.firstDay ?? 1) % 7;
}
function labels(locale: string, first: number) {
  const format = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, {
      timeZone: "UTC",
      calendar: "gregory",
      ...options,
    }).format;
  const short = format({ weekday: "short" }),
    long = format({ weekday: "long" });
  const weekdays = Array.from({ length: 7 }, (_, i) => {
    const day = new Date(Date.UTC(2023, 0, 1 + first + i));
    return { short: short(day), long: long(day) };
  });
  return {
    weekdays,
    monthName: format({ month: "long", year: "numeric" }),
    dayName: format({ dateStyle: "full" }),
    dayNumber: format({ day: "numeric" }),
  };
}
function today() {
  const now = new Date();
  return stamp(
    new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())),
  );
}
function constraints(
  min: string,
  max: string,
  isDateDisabled: (iso: string) => boolean,
) {
  const blocked = (iso: string) =>
    !!((min && iso < min) || (max && iso > max) || isDateDisabled(iso));
  const clamp = (iso: string) =>
    min && iso < min ? min : max && iso > max ? max : iso;
  function seek(start: Date, direction: number) {
    let day = start;
    // Stop even for a predicate that excludes every date without bounds.
    for (let step = 0; step < 3660; step++) {
      const iso = stamp(day);
      if ((min && iso < min) || (max && iso > max)) return;
      if (!isDateDisabled(iso)) return day;
      day = new Date(day.getTime() + direction * 86400000);
    }
  }
  function nearest(iso: string) {
    const start = date(clamp(iso));
    return seek(start, 1) ?? seek(start, -1) ?? start;
  }
  return { blocked, nearest, seek };
}
function move(day: Date, key: string, first: number) {
  const offset = (day.getUTCDay() - first + 7) % 7;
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
function days(day: Date, first: number) {
  const y = day.getUTCFullYear(),
    m = day.getUTCMonth();
  const start = (new Date(Date.UTC(y, m, 1)).getUTCDay() - first + 7) % 7,
    length = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return Array.from({ length: Math.ceil((start + length) / 7) }, (_, week) =>
    Array.from({ length: 7 }, (_, weekday) => {
      const n = week * 7 + weekday - start + 1;
      return n < 1 || n > length ? "" : stamp(new Date(Date.UTC(y, m, n)));
    }),
  );
}
export type CalendarProps = {
  /** Browser language, or a BCP 47 locale override. */
  locale?: string;
  /** First weekday, Sunday (0) through Saturday (6). Defaults to the locale. */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  /** Earliest allowed ISO date, inclusive. */
  min?: string;
  /** Latest allowed ISO date, inclusive. */
  max?: string;
  /** Return true for unavailable ISO dates. */
  isDateDisabled?: (iso: string) => boolean;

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
  locale = undefined,
  weekStartsOn = undefined,
  min = "",
  max = "",
  isDateDisabled = () => false,
  start = "2027-06-12",
  range = false,
  defaultValue = [],
  disabled = false,
  autoFocus = false,
  onValueChange = () => {},
  className = "",
  style = {},
}: CalendarProps) {
  const reduced = useReducedMotion(),
    language = useCalendarLocale(locale);
  const first = weekStartsOn ?? firstWeekday(language);
  const { weekdays, monthName, dayNumber, dayName } = labels(language, first);
  const localToday = useSyncExternalStore(subscribe, today, () => "");
  const { blocked, seek, nearest } = constraints(min, max, isDateDisabled);

  const [selected, setSelected] = useState(defaultValue),
    [position, setCursor] = useState(() => nearest(defaultValue[0] || start));
  const cursor = blocked(stamp(position)) ? nearest(stamp(position)) : position;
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
.tx-calendar abbr{text-decoration:none;overflow-wrap:anywhere}
.tx-calendar button[aria-current=date]{text-decoration:underline;text-underline-offset:3px}
.tx-calendar button:disabled:not([aria-pressed=true]){color:var(--tx-muted);text-decoration:line-through}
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
            disabled={
              disabled ||
              !!(min && stamp(cursor).slice(0, 7) <= min.slice(0, 7))
            }
            aria-label="Previous month"
            onClick={() => setCursor(nearest(stamp(month(cursor, -1))))}
          >
            ‹
          </button>
          <span aria-live="polite">{monthName(cursor)}</span>
          <button
            type="button"
            disabled={
              disabled ||
              !!(max && stamp(cursor).slice(0, 7) >= max.slice(0, 7))
            }
            aria-label="Next month"
            onClick={() => setCursor(nearest(stamp(month(cursor, 1))))}
          >
            ›
          </button>
        </header>
        <table aria-label={monthName(cursor)}>
          <thead>
            <tr>
              {weekdays.map(({ long, short }) => (
                <th scope="col" key={long}>
                  <abbr title={long}>{short}</abbr>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days(cursor, first).map((week, i) => (
              <tr key={i}>
                {week.map((iso, j) => {
                  const current = iso === stamp(cursor),
                    edge = selected.includes(iso);
                  return (
                    <td key={j}>
                      {iso && (
                        <button
                          type="button"
                          disabled={disabled || blocked(iso)}
                          ref={current ? active : undefined}
                          tabIndex={current ? 0 : -1}
                          data-iso={iso}
                          aria-label={dayName(date(iso))}
                          aria-current={iso === localToday ? "date" : undefined}
                          aria-pressed={
                            edge ||
                            (selected.length === 2 &&
                              iso > selected[0] &&
                              iso < selected[1])
                          }
                          data-edge={edge}
                          onClick={() => select(iso)}
                          onKeyDown={(e) => {
                            const day = move(date(iso), e.key, first);
                            if (day) {
                              e.preventDefault();
                              const next = seek(day, day < cursor ? -1 : 1);
                              if (next) {
                                focus.current = true;
                                setCursor(next);
                              }
                            }
                          }}
                        >
                          {dayNumber(date(iso))}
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
