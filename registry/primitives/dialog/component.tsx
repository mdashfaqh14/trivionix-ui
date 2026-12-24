"use client";
import {
  type CSSProperties,
  useId,
  useRef,
  useEffect,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import { lockScroll } from "@/registry/lib/scroll-lock";
export type DialogProps = {
  /** Text on the opener. */
  trigger?: string;
  /** Accessible dialog heading. */
  title?: string;
  /** Modal body including any controls. */
  content?: ReactNode;
  /** Dismiss button text. */
  closeLabel?: string;
  /** Disable the opener. */
  disabled?: boolean;
  /** Report opening and closing. */
  onOpenChange?: (open: boolean) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Dialog({
  trigger = "Open",
  title = "Dialog",
  content = null,
  closeLabel = "Close",
  disabled = false,
  onOpenChange = () => {},
  className = "",
  style = {},
}: DialogProps) {
  const reduced = useReducedMotion();
  const id = useId(),
    panel = useRef<HTMLDialogElement>(null),
    button = useRef<HTMLButtonElement>(null),
    unlock = useRef<null | (() => void)>(null);
  useEffect(
    () => () => {
      unlock.current?.();
    },
    [],
  );
  return (
    <>
      <style>{`.tx-dialog{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-dialog:focus-visible,.tx-dialog :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-dialog button{cursor:pointer}
 .tx-dialog>button,.tx-dialog dialog>header>button{padding:9px 14px;background:var(--tx-surface-2);border-radius:var(--tx-radius)}.tx-dialog>button:disabled{cursor:default;color:var(--tx-muted)}.tx-dialog dialog{margin:auto;max-width:calc(100vw - 16px);max-height:calc(100dvh - 16px);overflow:auto;overscroll-behavior:contain;padding:20px;width:24rem;border:1px solid var(--tx-line);border-radius:var(--tx-radius);background:var(--tx-canvas);color:var(--tx-ink);box-shadow:0 8px 30px var(--tx-glow);overflow-wrap:anywhere}.tx-dialog dialog::backdrop{background:color-mix(in srgb,var(--tx-ink) 35%,transparent)}.tx-dialog dialog>header{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:20px;flex-wrap:wrap}.tx-dialog header strong{font-size:19px}.tx-dialog dialog label{display:grid;gap:8px}.tx-dialog dialog input{min-width:0;padding:8px;border:1px solid var(--tx-muted);border-radius:var(--tx-radius)}
 @media(prefers-reduced-motion:reduce){.tx-dialog,.tx-dialog *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-dialog,.tx-dialog[data-motion=off],[data-motion=off] .tx-dialog *,.tx-dialog[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-dialog " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <button
          type="button"
          ref={button}
          aria-haspopup="dialog"
          aria-controls={id}
          disabled={disabled}
          onClick={() => {
            const dialog = panel.current;
            if (!dialog || dialog.open) return;
            unlock.current?.();
            dialog.showModal();
            unlock.current = lockScroll(dialog.ownerDocument);
            onOpenChange(true);
          }}
        >
          {trigger}
        </button>
        <dialog
          id={id}
          ref={panel}
          aria-labelledby={id + "-title"}
          onClose={(event) => {
            if (
              event.target !== event.currentTarget ||
              event.currentTarget.open
            )
              return;
            unlock.current?.();
            unlock.current = null;
            button.current?.focus({ preventScroll: true });
            onOpenChange(false);
          }}
          onKeyDown={(event) => {
            const dialog = event.currentTarget;
            if (
              event.key !== "Tab" ||
              (event.target as Element).closest("dialog") !== dialog
            )
              return;
            const targets = Array.from(
              dialog.querySelectorAll<HTMLElement>(
                "a[href],button,input,select,textarea,[tabindex]",
              ),
            ).filter(
              (el) =>
                el.tabIndex >= 0 &&
                !el.matches(":disabled") &&
                el.getClientRects().length &&
                !el.closest("[inert]"),
            );
            const first = targets[0],
              last = targets.at(-1);
            if (!first || !last) return;
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault();
              last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault();
              first.focus();
            }
          }}
        >
          <header>
            <strong id={id + "-title"}>{title}</strong>
            <button type="button" onClick={() => panel.current?.close()}>
              {closeLabel}
            </button>
          </header>
          <div>{content}</div>
        </dialog>
      </div>
    </>
  );
}
export default Dialog;
