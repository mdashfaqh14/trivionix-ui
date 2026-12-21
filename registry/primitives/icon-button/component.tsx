"use client";
import { type CSSProperties, useState, useId, type ReactNode } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type IconButtonProps = {
  /** Visible hint and accessible control name. */
  tooltip?: string;
  /** Decorative glyph. */
  icon?: ReactNode;
  /** Initial toggle state. */
  defaultPressed?: boolean;
  /** Receive toggle changes. */
  onPressedChange?: (pressed: boolean) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function IconButton({
  tooltip = "Bookmark note",
  icon = (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      stroke="currentColor"
      fill="none"
    >
      <path d="M6 4Q6 3 7 3H17Q18 3 18 4V21L12 16L6 21Z" />
    </svg>
  ),
  defaultPressed = false,
  onPressedChange = () => {},
  className = "",
  style = {},
}: IconButtonProps) {
  const reduced = useReducedMotion();
  const [pressed, set] = useState(defaultPressed),
    [hidden, dismiss] = useState(false);
  const id = useId();
  const label = tooltip.trim() || "Bookmark note";
  return (
    <>
      <style>{`.tx-icon-button{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-icon-button:focus-visible,.tx-icon-button :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-icon-button button{cursor:pointer}
 .tx-icon-button{position:relative}
.tx-icon-button button{display:grid;place-items:center;width:46px;aspect-ratio:1;border-radius:var(--tx-radius);background:var(--tx-surface);border:1px solid var(--tx-line)}
.tx-icon-button button:hover{background:var(--tx-surface-2)}
.tx-icon-button svg{stroke-width:1.8;stroke-linejoin:round}
.tx-icon-button [aria-pressed=true] svg{fill:var(--tx-accent)}
.tx-icon-button [role=tooltip]{position:absolute;bottom:calc(100% + 7px);left:50%;transform:translate(-50%,4px);opacity:0;visibility:hidden;width:max-content;max-width:min(75vw,18rem);overflow-wrap:anywhere;background:var(--tx-ink);color:var(--tx-surface);padding:6px 10px;font-size:13px;border-radius:calc(var(--tx-radius)*.6);transition:opacity var(--tx-dur-fast) var(--tx-ease),transform var(--tx-dur-fast) var(--tx-ease)}
.tx-icon-button [role=tooltip]::after{content:"";position:absolute;inset:100% 0 -8px}
.tx-icon-button:is(:hover,:focus-within) [role=tooltip]{opacity:1;visibility:visible;transform:translate(-50%,0)}
 @media(prefers-reduced-motion:reduce){.tx-icon-button,.tx-icon-button *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-icon-button,.tx-icon-button[data-motion=off],[data-motion=off] .tx-icon-button *,.tx-icon-button[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-icon-button " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        onMouseEnter={() => dismiss(false)}
      >
        <button
          type="button"
          aria-pressed={pressed}
          aria-label={label}
          aria-describedby={id}
          onFocus={() => dismiss(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape") dismiss(true);
          }}
          onClick={() => {
            set(!pressed);
            onPressedChange(!pressed);
          }}
        >
          <span aria-hidden="true">{icon}</span>
        </button>
        <span id={id} role="tooltip" hidden={hidden}>
          {label}
        </span>
      </div>
    </>
  );
}
export default IconButton;
