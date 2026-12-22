"use client";
import { type CSSProperties, useState } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type AlertProps = {
  /** Visible severity label. */
  tone?: "Note" | "Success" | "Warning" | "Error";
  /** Actionable notice. */
  message?: string;
  /** Called when the message is hidden. */
  onDismiss?: () => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Alert({
  tone = "Note",
  message = "Draft stored locally. Connect to sync.",
  onDismiss = () => {},
  className = "",
  style = {},
}: AlertProps) {
  const reduced = useReducedMotion();
  const [hidden, toggle] = useState(false);
  return (
    <>
      <style>{`.tx-alert{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-alert:focus-visible,.tx-alert :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-alert button{cursor:pointer}
 .tx-alert button{font-weight:600;line-height:1.4;padding:7px 10px;border-radius:var(--tx-radius);background:var(--tx-surface-2);font-size:14px}.tx-alert button.primary{background:var(--tx-accent);color:var(--tx-accent-ink)}.tx-alert button:disabled{cursor:default;color:var(--tx-muted)}.tx-alert{width:100%;padding:14px;background:var(--tx-surface);border-radius:var(--tx-radius)}.tx-alert [data-tone]{border-left:3px solid var(--tx-accent);padding-left:12px;margin-bottom:12px}.tx-alert [data-tone=Warning]{border-left-style:dashed}.tx-alert [data-tone=Error]{border-left:6px double var(--tx-ink)}.tx-alert [data-tone=Success] strong:before{content:"✓ "}.tx-alert strong{display:block;margin-bottom:5px}.tx-alert button{display:block;margin-left:auto}
 @media(prefers-reduced-motion:reduce){.tx-alert,.tx-alert *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-alert,.tx-alert[data-motion=off],[data-motion=off] .tx-alert *,.tx-alert[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-alert " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <div
          role={tone === "Error" ? "alert" : "status"}
          data-tone={tone}
          hidden={hidden}
        >
          <strong>{tone}</strong>
          <span>{message}</span>
        </div>
        <button
          type="button"
          onClick={() => {
            if (!hidden) onDismiss();
            toggle(!hidden);
          }}
        >
          {hidden ? "Restore notice" : "Dismiss"}
        </button>
      </div>
    </>
  );
}
export default Alert;
