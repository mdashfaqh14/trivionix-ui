"use client";
import { type CSSProperties, useId, useState, useRef } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type AlertDialogProps = {
  /** Button text. */
  trigger?: string;
  /** Question shown in the modal. */
  title?: string;
  /** Consequence of confirmation. */
  description?: string;
  /** Confirm button label. */
  action?: string;
  /** Status on confirmation. */
  confirmation?: string;
  /** Disable the trigger. */
  disabled?: boolean;
  /** Perform the confirmed action. */
  onConfirm?: () => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function AlertDialog({
  trigger = "Discard draft",
  title = "Discard this route?",
  description = "You will lose all unsaved waypoints.",
  action = "Discard",
  confirmation = "Draft discarded.",
  disabled = false,
  onConfirm = () => {},
  className = "",
  style = {},
}: AlertDialogProps) {
  const reduced = useReducedMotion();
  const id = useId(),
    ref = useRef<HTMLDialogElement>(null),
    [done, set] = useState(false);
  return (
    <>
      <style>{`.tx-alert-dialog{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-alert-dialog:focus-visible,.tx-alert-dialog :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-alert-dialog button{cursor:pointer}
 .tx-alert-dialog button{font-weight:600;line-height:1.4;padding:7px 10px;border-radius:var(--tx-radius);background:var(--tx-surface-2);font-size:14px}.tx-alert-dialog button.primary{background:var(--tx-accent);color:var(--tx-accent-ink)}.tx-alert-dialog button:disabled{cursor:default;color:var(--tx-muted)}.tx-alert-dialog{display:grid;gap:8px;min-height:92px;align-content:center;text-align:center}.tx-alert-dialog dialog{margin:auto;padding:20px;color:var(--tx-ink);border:1px solid var(--tx-line);background:var(--tx-canvas);border-radius:var(--tx-radius);width:min(340px,90vw);text-align:left}.tx-alert-dialog dialog::backdrop{background:color-mix(in srgb,var(--tx-ink) 30%,transparent)}.tx-alert-dialog p{margin:8px 0 20px}.tx-alert-dialog strong{font-size:19px}.tx-alert-dialog footer{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:10px}
 @media(prefers-reduced-motion:reduce){.tx-alert-dialog,.tx-alert-dialog *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-alert-dialog,.tx-alert-dialog[data-motion=off],[data-motion=off] .tx-alert-dialog *,.tx-alert-dialog[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-alert-dialog " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <button
          type="button"
          disabled={disabled}
          onClick={() => {
            set(false);
            ref.current?.showModal();
          }}
        >
          {trigger}
        </button>
        <dialog
          role="alertdialog"
          ref={ref}
          aria-labelledby={id}
          aria-describedby={id + "-description"}
        >
          <strong id={id}>{title}</strong>
          <p id={id + "-description"}>{description}</p>
          <footer>
            <button type="button" onClick={() => ref.current?.close()}>
              Cancel
            </button>
            <button
              type="button"
              className="primary"
              onClick={() => {
                ref.current?.close();
                set(true);
                onConfirm();
              }}
            >
              {action}
            </button>
          </footer>
        </dialog>
        <output>{done ? confirmation : ""}</output>
      </div>
    </>
  );
}
export default AlertDialog;
