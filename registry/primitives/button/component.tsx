"use client";
import {
  type CSSProperties,
  type ReactNode,
  type MouseEventHandler,
} from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type ButtonProps = {
  /** Choose the action hierarchy. */
  variant?: "accent" | "outline" | "ghost" | "soft" | "link";
  /** Set the target size. */
  size?: "sm" | "md" | "lg";
  /** Action label. */
  children?: ReactNode;
  /** Block activation while pending. */
  loading?: boolean;
  /** Pending label. */
  loadingLabel?: string;
  /** Disable interaction. */
  disabled?: boolean;
  /** Native button behavior. */
  type?: "button" | "submit" | "reset";
  /** Handle activation. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Button({
  variant = "accent",
  size = "md",
  children = "Send update",
  loading = false,
  loadingLabel = "Sending…",
  disabled = false,
  type = "button",
  onClick = () => {},
  className = "",
  style = {},
}: ButtonProps) {
  const reduced = useReducedMotion();

  return (
    <>
      <style>{`.tx-button{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-button:focus-visible,.tx-button :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-button button{cursor:pointer}
 .tx-button{display:inline-flex;align-items:center;justify-content:center;gap:1em;min-height:44px;padding:0 1.25em;border:1px solid transparent;border-radius:var(--tx-radius);cursor:pointer;font-weight:650;background:var(--tx-surface);overflow-wrap:anywhere}
.tx-button[data-size=sm]{min-height:36px;font-size:13px}
.tx-button[data-size=lg]{min-height:54px;font-size:17px}
.tx-button[data-variant=accent]{background:var(--tx-accent);color:var(--tx-accent-ink)}
.tx-button[data-variant=outline]{border-color:var(--tx-muted)}
.tx-button[data-variant=soft]{background:color-mix(in srgb,var(--tx-accent) 12%,var(--tx-surface))}
.tx-button[data-variant=link]{padding:0 .25em;text-decoration:underline;text-underline-offset:4px}
.tx-button[data-variant=ghost]{background:transparent}
.tx-button[data-variant=ghost]:hover{background:var(--tx-surface-2)}
.tx-button span{font-size:1.25em;transition:transform var(--tx-dur-fast) var(--tx-ease)}
.tx-button:not([data-motion=off]):hover span{transform:translateX(3px)}
.tx-button:disabled{cursor:not-allowed}
.tx-button[aria-busy=true]{cursor:progress}
@media(prefers-reduced-motion:reduce){.tx-button:hover span{transform:none!important}}
 @media(prefers-reduced-motion:reduce){.tx-button,.tx-button *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-button,.tx-button[data-motion=off],[data-motion=off] .tx-button *,.tx-button[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <button
        className={"tx-button " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        type={type}
        disabled={disabled}
        aria-disabled={loading || undefined}
        aria-busy={loading}
        onClick={(event) => {
          if (loading) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          onClick(event);
        }}
        data-variant={variant}
        data-size={size}
      >
        {loading ? (
          loadingLabel
        ) : (
          <>
            {children}
            <span aria-hidden="true">→</span>
          </>
        )}
      </button>
    </>
  );
}
export default Button;
