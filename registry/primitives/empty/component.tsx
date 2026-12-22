"use client";
import { type CSSProperties } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type EmptyProps = {
  /** Heading for the empty collection. */
  title?: string;
  /** Explain the next step. */
  description?: string;
  /** Action label. */
  action?: string;
  /** Retain focus and block repeated actions. */
  busy?: boolean;
  /** Pending action label. */
  busyLabel?: string;
  /** Error message in place of the description. */
  error?: string;
  /** Disable the action. */
  disabled?: boolean;
  /** Handle the primary action. */
  onAction?: () => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Empty({
  title = "No field notes yet",
  description = "Save your first observation here.",
  action = "Create a note",
  busy = false,
  busyLabel = "Creating…",
  error = "",
  disabled = false,
  onAction = () => {},
  className = "",
  style = {},
}: EmptyProps) {
  const reduced = useReducedMotion();

  return (
    <>
      <style>{`.tx-empty{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-empty:focus-visible,.tx-empty :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-empty button{cursor:pointer}
 .tx-empty{width:21rem;text-align:center;padding:18px 12px;border-radius:var(--tx-radius);background:var(--tx-surface);overflow-wrap:anywhere}
.tx-empty svg{display:block;margin:0 auto 12px;stroke-linejoin:round;stroke-linecap:round;stroke-width:2;transition:transform var(--tx-dur-fast) var(--tx-ease)}
.tx-empty svg path:last-child{stroke:var(--tx-accent);stroke-width:3}
.tx-empty:has(button:not(:disabled):hover) svg{transform:translateY(-3px)}
.tx-empty h2{font-size:19px;font-weight:650;margin:0}
.tx-empty p{margin:6px 0 18px;color:var(--tx-muted);font-size:14px}
.tx-empty button{padding:10px 16px;min-height:42px;background:var(--tx-accent);color:var(--tx-accent-ink);font-weight:650;border-radius:var(--tx-radius)}
.tx-empty button:disabled{background:var(--tx-surface-2);color:var(--tx-muted);cursor:not-allowed}
.tx-empty button[aria-busy=true]{cursor:progress}
 @media(prefers-reduced-motion:reduce){.tx-empty,.tx-empty *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-empty,.tx-empty[data-motion=off],[data-motion=off] .tx-empty *,.tx-empty[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <section
        className={"tx-empty " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 56 50"
          width="56"
          height="50"
          fill="none"
          stroke="currentColor"
        >
          <path d="M8 13h14l5 5h21v23H8z" />
          <path d="M13 13V7h30v11" />
          <path d="M23 29h10m-5-5v10" />
        </svg>
        <h2>{title}</h2>
        <p role="status">{error || description}</p>
        <button
          type="button"
          disabled={disabled}
          aria-busy={busy}
          aria-disabled={busy || undefined}
          onClick={(e) => {
            if (busy) {
              e.preventDefault();
              e.stopPropagation();
              return;
            }
            onAction();
          }}
        >
          {busy ? busyLabel : action}
        </button>
      </section>
    </>
  );
}
export default Empty;
