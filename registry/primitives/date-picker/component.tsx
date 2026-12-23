"use client";
import { floatPanel } from "@/registry/lib/floating";
import { useLayoutEffect } from "react";
import { type CSSProperties, useState, useRef, useId, useEffect } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import Calendar, { useCalendarLocale } from "../calendar/component";
export type DatePickerProps = {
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

  /** Wait for two endpoints before committing. */
  range?: boolean;
  /** Empty trigger label. */
  label?: string;
  /** Initial calendar date in YYYY-MM-DD format. */
  start?: string;
  /** Initial committed ISO dates. */
  defaultValue?: string[];
  /** Disable the trigger. */
  disabled?: boolean;
  /** Receive complete selections. */
  onValueChange?: (dates: string[]) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function DatePicker({
  locale = undefined,
  weekStartsOn = undefined,
  min = "",
  max = "",
  isDateDisabled = () => false,
  range = false,
  label = range ? "Choose range" : "Choose date",
  start = "2027-06-12",
  defaultValue = [],
  disabled = false,
  onValueChange = () => {},
  className = "",
  style = {},
}: DatePickerProps) {
  const reduced = useReducedMotion(),
    language = useCalendarLocale(locale);
  const format = new Intl.DateTimeFormat(language, {
    dateStyle: "medium",
    calendar: "gregory",
    timeZone: "UTC",
  });
  const [dates, setDates] = useState(defaultValue),
    [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null),
    container = useRef<HTMLDivElement>(null),
    id = useId();
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  function select(next: string[]) {
    if (range && next.length !== 2) return;
    setDates(next);
    onValueChange(next);
    close();
  }
  useEffect(() => {
    if (!open) return;
    function outside(e: PointerEvent) {
      if (e.target instanceof Node && !container.current?.contains(e.target))
        setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  const panel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const anchor = trigger.current,
      overlay = panel.current;
    if (!open || !anchor || !overlay) return;
    const dispose = floatPanel(anchor, overlay, { width: 320 });
    overlay.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
    return dispose;
  }, [open]);
  return (
    <>
      <style>{`.tx-date-picker{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-date-picker:focus-visible,.tx-date-picker :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-date-picker button{cursor:pointer}
 .tx-date-picker{width:20rem}
.tx-date-picker>button{padding:12px 10px;text-align:start;background:var(--tx-surface);border-radius:var(--tx-radius);border:1px solid var(--tx-muted);width:100%;font-size:14px;font-variant-numeric:tabular-nums}
.tx-date-picker>button::after{content:"⌄";float:right}
.tx-date-picker>button:disabled{cursor:not-allowed;color:var(--tx-muted)}
.tx-date-picker>button[aria-expanded=true]{border-color:var(--tx-accent)}
.tx-date-picker>[role=dialog]{margin-top:8px;border-radius:var(--tx-radius);box-shadow:0 6px 18px var(--tx-glow)}
.tx-date-picker>[role=dialog]{padding:0;border:none;color:var(--tx-ink);background:var(--tx-surface)} @media(prefers-reduced-motion:reduce){.tx-date-picker,.tx-date-picker *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-date-picker,.tx-date-picker[data-motion=off],[data-motion=off] .tx-date-picker *,.tx-date-picker[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-date-picker " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        ref={container}
        onKeyDown={(e) => {
          if (open && e.key === "Escape") {
            e.preventDefault();
            close();
          }
        }}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
            setOpen(false);
        }}
      >
        <button
          type="button"
          ref={trigger}
          disabled={disabled}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          {dates.length
            ? dates
                .map((iso) => format.format(new Date(iso + "T00:00:00Z")))
                .join(" – ")
            : label}
        </button>
        <div
          ref={panel}
          hidden={!open}
          role="dialog"
          aria-label="Choose dates"
          id={id}
        >
          {open && (
            <Calendar
              locale={language}
              weekStartsOn={weekStartsOn}
              min={min}
              max={max}
              isDateDisabled={isDateDisabled}
              range={range}
              defaultValue={dates}
              start={start}
              onValueChange={select}
            />
          )}
        </div>
      </div>
    </>
  );
}
export default DatePicker;
