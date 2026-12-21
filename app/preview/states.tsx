import type { ReactNode } from "react";
export function States({
  examples,
  compact = false,
}: {
  examples: [string, ReactNode][];
  compact?: boolean;
}) {
  return (
    <div className="tx-states" data-compact={compact || undefined}>
      <style>{`.tx-states{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr));gap:14px;align-items:start;width:100%;max-width:54rem;margin:auto;padding:24px 12px}
.tx-states[data-compact]{grid-template-columns:repeat(auto-fit,minmax(min(100%,11rem),1fr))}
.tx-states>section{display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;gap:14px;min-width:0;padding:14px 8px;background:var(--tx-canvas);color:var(--tx-ink);border:1px solid var(--tx-line);border-radius:var(--tx-radius)}
.tx-states>section>small{font:500 12px/1.4 var(--tx-font-mono);color:var(--tx-muted)}
`}</style>
      {examples.map(([label, element], index) => (
        <section key={label} data-example={index}>
          <small>{label}</small>
          {element}
        </section>
      ))}
    </div>
  );
}
