"use client";
import { useState } from "react";
import SpotlightFollow from "./component";
export default function Demo() {
  const [alternate, set] = useState(false);
  return (
    <section data-effect-scene="" className="tx-spotlight-follow-demo">
      <style>{`.tx-spotlight-follow-demo{position:relative;isolation:isolate;width:100%;min-width:0;overflow:hidden;container-type:inline-size;background:var(--tx-canvas);color:var(--tx-ink);font-family:var(--tx-font-display)}
.tx-spotlight-follow-demo>article{position:relative;width:clamp(244px,44cqi,580px);box-sizing:border-box;min-height:clamp(410px,40cqi,580px);display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding:34px 0 34px clamp(20px,6cqi,84px);isolation:isolate}
.tx-spotlight-follow-demo>article:before{content:"";position:absolute;inset:0 -16cqi 0 0;background:linear-gradient(to right,var(--tx-canvas) calc(100% - 16cqi),transparent);z-index:-1}
.tx-spotlight-follow-demo h2{font:700 clamp(34px,5.15cqi,82px)/.99 var(--tx-font-display);letter-spacing:-.05em;margin:0;text-wrap:balance}
.tx-spotlight-follow-demo p{margin:20px 0 26px;font:450 clamp(15px,1.45cqi,20px)/1.5 var(--tx-font-display);max-width:34ch;text-wrap:pretty}
.tx-spotlight-follow-demo button{display:inline-flex;align-items:center;justify-content:center;gap:16px;color:var(--tx-accent-ink);background:var(--tx-accent);border:0;cursor:pointer;font:600 14px/1.3 var(--tx-font-display);padding:13px 18px;border-radius:var(--tx-radius)}
.tx-spotlight-follow-demo button:focus-visible{outline:2px solid var(--tx-ink);outline-offset:4px}
.tx-spotlight-follow-demo button:hover{text-decoration:underline;text-underline-offset:3px}
.tx-spotlight-follow-demo button:after{content:"";width:8px;height:8px;border:solid currentColor;border-width:2px 2px 0 0;transform:rotate(45deg)}
.tx-spotlight-follow-demo [aria-pressed=true]:after{transform:rotate(225deg)}
@container(max-width:620px){.tx-spotlight-follow-demo>article{width:100%;min-height:478px;justify-content:end;padding:226px 24px 26px}.tx-spotlight-follow-demo>article:before{inset:0;background:linear-gradient(to top,var(--tx-canvas) calc(100% - 220px),transparent calc(100% - 146px))}.tx-spotlight-follow-demo p{margin:14px 0 22px}}
`}</style>
      <SpotlightFollow
        intensity={alternate ? 0.58 : 0.96}
        speed={alternate ? 0.5 : 1}
        accent={alternate ? "var(--tx-accent-2)" : undefined}
        accent2={alternate ? "var(--tx-accent)" : undefined}
      />
      <article>
        <h2>Follow the signal</h2>
        <p>
          Move the light across the board to reveal a second layer of fine
          marks.
        </p>
        <button
          type="button"
          aria-pressed={alternate}
          onClick={() => set(!alternate)}
        >
          Soften the light
        </button>
      </article>
    </section>
  );
}
