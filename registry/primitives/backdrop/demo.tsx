"use client";
import { useRef } from "react";
import { States } from "@/app/preview/states";
import Backdrop from "./component";
function Sample({ variant }: { variant: "dim" | "blur" }) {
  const modal = useRef<HTMLDialogElement>(null),
    title = "Preview " + variant;
  return (
    <div className="tx-layer-demo">
      <span aria-hidden="true" />
      <Backdrop variant={variant} />
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => modal.current?.showModal()}
      >
        {title}
      </button>
      <dialog ref={modal} aria-label={title}>
        <Backdrop variant={variant} />
        <article>
          {variant === "dim" ? "Dim layer" : "Blur layer"}
          <button type="button" onClick={() => modal.current?.close()}>
            Close
          </button>
        </article>
      </dialog>
    </div>
  );
}
export default function Demo() {
  return (
    <>
      <style>{`.tx-layer-demo{position:relative;isolation:isolate;display:grid;place-items:center;width:100%;height:174px;overflow:hidden;border-radius:var(--tx-radius);background:repeating-linear-gradient(45deg,var(--tx-surface) 0 24px,var(--tx-surface-2) 24px 44px)}.tx-layer-demo>span{position:absolute;inset:18% 15%;border:8px solid var(--tx-muted);border-radius:50%}.tx-layer-demo button,.tx-layer-demo main,.tx-layer-demo article{position:relative;color:var(--tx-ink);background:var(--tx-surface);padding:12px 16px;border:1px solid var(--tx-line);border-radius:var(--tx-radius);font:500 14px/1.4 var(--tx-font-display)}.tx-layer-demo button{cursor:pointer}.tx-layer-demo button:focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}.tx-layer-demo dialog{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;background:transparent;border:none;padding:0;margin:0}.tx-layer-demo dialog[open]{display:grid;place-items:center}.tx-layer-demo dialog::backdrop{background:transparent}.tx-layer-demo article{display:grid;justify-items:center;gap:14px}`}</style>
      <States
        examples={[
          ["Dim", <Sample key="dim" variant="dim" />],
          ["Blur", <Sample key="blur" variant="blur" />],
        ]}
      />
    </>
  );
}
