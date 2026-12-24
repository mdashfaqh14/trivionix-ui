"use client";
import { floatPanel } from "@/registry/lib/floating";
import { useLayoutEffect } from "react";
import { type CSSProperties, useRef, useId, useState } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type HoverCardProps = {
  /** Display name. */
  name?: string;
  /** Role in the crew. */
  role?: string;
  /** Brief profile. */
  summary?: string;
  /** Show the details initially. */
  defaultOpen?: boolean;
  /** Receive follow changes. */
  onFollow?: (following: boolean) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function HoverCard({
  name = "Mira Fern",
  role = "Survey lead",
  summary = "Maps seasonal crossings on the north ridge.",
  defaultOpen = false,
  onFollow = () => {},
  className = "",
  style = {},
}: HoverCardProps) {
  const reduced = useReducedMotion();
  const id = useId(),
    trigger = useRef<HTMLButtonElement>(null),
    [open, show] = useState(defaultOpen),
    [following, set] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const anchor = trigger.current,
      overlay = panel.current;
    if (!open || !anchor || !overlay) return;
    const dispose = floatPanel(anchor, overlay, {
      width: 280,
      align: "center",
      gap: 0,
    });
    return dispose;
  }, [open]);
  return (
    <>
      <style>{`.tx-hover-card{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-hover-card:focus-visible,.tx-hover-card :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-hover-card button{cursor:pointer}
 .tx-hover-card{width:18rem;text-align:center;overflow-wrap:anywhere}
.tx-hover-card>button{display:inline-block;text-decoration:underline dotted;text-underline-offset:5px;font-weight:650;padding:10px}
.tx-hover-card [role=region]{text-align:start;border-radius:var(--tx-radius);border:1px solid var(--tx-line);background:var(--tx-surface);padding:16px;animation:tx-profile-in var(--tx-dur-fast) var(--tx-ease)}
.tx-hover-card p{margin:6px 0 14px;color:var(--tx-muted);font-size:14px}
.tx-hover-card [aria-pressed]{padding:9px 12px;border:1px solid var(--tx-muted);border-radius:calc(var(--tx-radius)*.7)}
.tx-hover-card [aria-pressed=true]{background:var(--tx-ink);color:var(--tx-surface)}
@keyframes tx-profile-in{from{opacity:0;transform:translateY(-3px)}}
.tx-hover-card [role=region]{color:var(--tx-ink)} @media(prefers-reduced-motion:reduce){.tx-hover-card,.tx-hover-card *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-hover-card,.tx-hover-card[data-motion=off],[data-motion=off] .tx-hover-card *,.tx-hover-card[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-hover-card " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        onMouseLeave={(e) => {
          if (!e.currentTarget.matches(":focus-within")) show(false);
        }}
        onBlur={(e) => {
          if (e.currentTarget.contains(e.relatedTarget)) return;
          // A pointer moves focus on press. Wait for the click before collapsing
          // this card so the next target doesn't move out from under the pointer.
          if (
            e.relatedTarget instanceof Element &&
            e.relatedTarget.matches(":active")
          ) {
            document.addEventListener("click", () => show(false), {
              once: true,
            });
          } else show(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            trigger.current?.focus();
            show(false);
          }
        }}
      >
        <button
          type="button"
          ref={trigger}
          aria-expanded={open}
          aria-controls={id}
          onMouseEnter={() => show(true)}
          onFocus={() => show(true)}
          onClick={() => show(true)}
        >
          {name}
        </button>
        <div
          ref={panel}
          role="region"
          id={id}
          aria-label="Crew details"
          hidden={!open}
        >
          <strong>{role}</strong>
          <p>{summary}</p>
          <button
            type="button"
            aria-pressed={following}
            onClick={() => {
              set(!following);
              onFollow(!following);
            }}
          >
            Follow updates
          </button>
        </div>
      </div>
    </>
  );
}
export default HoverCard;
