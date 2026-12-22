"use client";
import { type CSSProperties, useState, Fragment } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type KbdProps = {
  /** Modifier keys followed by a KeyboardEvent key. */
  keys?: string[];
  /** Enable a local shortcut exercise. */
  practice?: boolean;
  /** Receive a successful activation. */
  onActivate?: () => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Kbd({
  keys = ["Shift", "K"],
  practice = false,
  onActivate = () => {},
  className = "",
  style = {},
}: KbdProps) {
  const reduced = useReducedMotion();
  const [count, set] = useState(0);
  function activate() {
    set((c) => c + 1);
    onActivate();
  }
  const caps = (
    <span>
      {keys.map((key, i) => (
        <Fragment key={i}>
          {i > 0 && <i aria-hidden="true">+</i>}
          <kbd>{key}</kbd>
        </Fragment>
      ))}
    </span>
  );
  return (
    <>
      <style>{`.tx-kbd{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-kbd:focus-visible,.tx-kbd :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-kbd button{cursor:pointer}
 .tx-kbd{text-align:center}
.tx-kbd span{display:inline-flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px}
.tx-kbd kbd{padding:8px 12px;min-width:38px;border:1px solid var(--tx-line);border-bottom:3px solid var(--tx-muted);border-radius:calc(var(--tx-radius)*.65);background:var(--tx-surface);font:600 14px var(--tx-font-mono);transition:transform var(--tx-dur-fast) var(--tx-ease);overflow-wrap:anywhere}
.tx-kbd i{font-style:normal;color:var(--tx-muted)}
.tx-kbd button{padding:4px}
.tx-kbd button:active kbd{transform:translateY(2px)}
.tx-kbd output{display:block;color:var(--tx-muted);font-size:13px;font-variant-numeric:tabular-nums;margin-top:10px}
 @media(prefers-reduced-motion:reduce){.tx-kbd,.tx-kbd *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-kbd,.tx-kbd[data-motion=off],[data-motion=off] .tx-kbd *,.tx-kbd[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-kbd " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        {practice ? (
          <>
            <button
              type="button"
              aria-label={"Try " + keys.join(" + ")}
              aria-keyshortcuts={keys.join("+")}
              onClick={activate}
              onKeyDown={(e) => {
                const modifiers = {
                  Shift: e.shiftKey,
                  Control: e.ctrlKey,
                  Alt: e.altKey,
                  Meta: e.metaKey,
                };
                if (
                  e.key.toLowerCase() === keys.at(-1)?.toLowerCase() &&
                  Object.entries(modifiers).every(
                    ([key, down]) => keys.slice(0, -1).includes(key) === down,
                  )
                ) {
                  e.preventDefault();
                  if (!e.repeat) activate();
                }
              }}
            >
              {caps}
            </button>
            <output>
              {count ? "Practiced · " + count : "Try the shortcut"}
            </output>
          </>
        ) : (
          caps
        )}
      </div>
    </>
  );
}
export default Kbd;
