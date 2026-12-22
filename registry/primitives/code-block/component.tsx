"use client";
import { type CSSProperties, useId, useState } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
const pattern =
  /(\/\/.*|\/\*.*?\*\/|<!--.*?-->|"[^"]*"|'[^']*'|\b(?:type|const|let|var|return|export|function|import|from|number|string|boolean|class|interface)\b|<\/?[\w-]+|[\w-]+(?=\s*:)|\b\d+(?:\.\d+)?\w*)/g;
function tone(part: string) {
  return /^(?:\/\/|\/\*|<!--)/.test(part)
    ? "comment"
    : /^[\d'"]/.test(part)
      ? "literal"
      : "keyword";
}
export type CodeBlockProps = {
  /** Source files with optional one-based highlighted lines. */
  files?: { name: string; code: string; highlight?: number[] }[];
  /** Zero-based active tab. */
  initialFile?: number;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function CodeBlock({
  files = [
    {
      name: "map.ts",
      code: "type Point = number;\nconst east: Point = 12;",
      highlight: [2],
    },
    { name: "map.js", code: "// Kilometres\nconst east = 12;", highlight: [2] },
    { name: "map.css", code: ".east {\n  margin: 12px;\n}", highlight: [2] },
    { name: "map.html", code: "<div>\n  <b>East</b>\n</div>", highlight: [2] },
  ],
  initialFile = 0,
  className = "",
  style = {},
}: CodeBlockProps) {
  const reduced = useReducedMotion();
  const id = useId(),
    [index, change] = useState(initialFile),
    [message, set] = useState("Copy");
  if (!files.length) return null;
  const active = files[index] ? index : 0,
    file = files[active]!;
  function select(i: number) {
    change(i);
    set("Copy");
  }
  return (
    <>
      <style>{`.tx-code-block{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-code-block:focus-visible,.tx-code-block :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-code-block button{cursor:pointer}
 .tx-code-block{width:100%;background:var(--tx-surface);border-radius:var(--tx-radius);padding:10px;font:13px/1.7 var(--tx-font-mono)}.tx-code-block [role=tablist]{display:flex;flex-wrap:wrap;gap:6px}.tx-code-block button{padding:4px}.tx-code-block [aria-selected=true]{box-shadow:inset 0 -2px var(--tx-accent)}.tx-code-block .copy{display:block;margin:10px 0 10px auto;background:var(--tx-surface-2);padding-inline:10px;border-radius:var(--tx-radius)}.tx-code-block pre{margin:0;overflow:auto}.tx-code-block code{font:inherit;display:block;padding-inline:8px;min-width:max-content}.tx-code-block [data-mark=true]{background:var(--tx-surface-2);box-shadow:inset 3px 0 var(--tx-accent)}.tx-code-block .comment{color:var(--tx-muted)}.tx-code-block .keyword{font-weight:bold;color:color-mix(in srgb,var(--tx-ink) 84%,var(--tx-accent))}.tx-code-block .literal{color:var(--tx-accent-ink);background:var(--tx-accent)}
 @media(prefers-reduced-motion:reduce){.tx-code-block,.tx-code-block *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-code-block,.tx-code-block[data-motion=off],[data-motion=off] .tx-code-block *,.tx-code-block[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-code-block " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <div role="tablist" aria-label="Files">
          {files.map(({ name }, i) => (
            <button
              role="tab"
              type="button"
              key={i}
              id={id + i}
              aria-controls={id}
              tabIndex={i === active ? 0 : -1}
              aria-selected={i === active}
              onClick={() => select(i)}
              onKeyDown={(e) => {
                const next = (
                  {
                    ArrowRight: (i + 1) % files.length,
                    ArrowLeft: (i + files.length - 1) % files.length,
                    Home: 0,
                    End: files.length - 1,
                  } as Record<string, number>
                )[e.key];
                if (next !== undefined) {
                  e.preventDefault();
                  document.getElementById(id + next)?.focus();
                  select(next);
                }
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="copy"
          aria-live="polite"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(file.code);
              set("Copied");
            } catch {
              set("Copy failed");
            }
          }}
        >
          {message}
        </button>
        <pre role="tabpanel" id={id} aria-labelledby={id + active} tabIndex={0}>
          {file.code.split("\n").map((line, i) => (
            <code key={i} data-mark={!!file.highlight?.includes(i + 1)}>
              {line.split(pattern).map((part, j) =>
                j % 2 ? (
                  <span key={j} className={tone(part)}>
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
              {"\n"}
            </code>
          ))}
        </pre>
      </div>
    </>
  );
}
export default CodeBlock;
