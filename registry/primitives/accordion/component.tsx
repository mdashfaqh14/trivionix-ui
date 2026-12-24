"use client";
import { type CSSProperties, type ReactNode, useState, useId } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type AccordionProps = {
  /** Distinct section identifiers, headings and panels. */
  items?: {
    id: string;
    title: ReactNode;
    content: ReactNode;
    disabled?: boolean;
  }[];
  /** Permit one or multiple open panels. */
  mode?: "single" | "multiple";
  /** Initially expanded section identifiers. */
  defaultOpen?: string[];
  /** Controlled expanded identifiers. */
  open?: string[] | undefined;
  /** Report the next expanded identifiers. */
  onOpenChange?: (open: string[]) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Accordion({
  items = [],
  mode = "single",
  defaultOpen = [],
  open = undefined,
  onOpenChange = () => {},
  className = "",
  style = {},
}: AccordionProps) {
  const reduced = useReducedMotion();
  const prefix = useId(),
    [value, set] = useState(defaultOpen);
  const active =
    mode === "single" ? (open ?? value).slice(0, 1) : (open ?? value);
  return (
    <>
      <style>{`.tx-accordion{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-accordion:focus-visible,.tx-accordion :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-accordion button{cursor:pointer}
 .tx-accordion{width:100%;overflow-wrap:anywhere}.tx-accordion>div{border-bottom:1px solid var(--tx-line)}.tx-accordion>div>h3{margin:0;font:inherit}.tx-accordion>div>h3>button{width:100%;display:flex;align-items:center;justify-content:space-between;gap:14px;text-align:start;padding:14px 8px;font-weight:650}.tx-accordion>div>h3>button:disabled{color:var(--tx-muted);cursor:default}.tx-accordion>div>h3>button>span:after{content:"+"}.tx-accordion>div>h3>button[aria-expanded=true]>span:after{content:"−"}.tx-accordion>div>div{padding:0 8px 16px;font-size:14px}
 @media(prefers-reduced-motion:reduce){.tx-accordion,.tx-accordion *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-accordion,.tx-accordion[data-motion=off],[data-motion=off] .tx-accordion *,.tx-accordion[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-accordion " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        data-mode={mode}
        onKeyDown={(e) => {
          const buttons = Array.from(
            e.currentTarget.querySelectorAll<HTMLButtonElement>(
              ":scope>div>h3>button:not(:disabled)",
            ),
          );
          const i = buttons.indexOf(e.target as HTMLButtonElement);
          if (i < 0) return;
          const j = (
            {
              ArrowDown: (i + 1) % buttons.length,
              ArrowUp: (i + buttons.length - 1) % buttons.length,
              Home: 0,
              End: buttons.length - 1,
            } as Record<string, number>
          )[e.key];
          if (j !== undefined) {
            e.preventDefault();
            buttons[j].focus();
          }
        }}
      >
        {items.map(({ id, title, content, disabled }, i) => {
          const expanded = active.includes(id),
            panel = prefix + "-panel-" + i;
          return (
            <div key={id}>
              <h3>
                <button
                  type="button"
                  disabled={disabled}
                  aria-expanded={expanded}
                  aria-controls={panel}
                  onClick={() => {
                    const next = expanded
                      ? active.filter((x) => x !== id)
                      : mode === "multiple"
                        ? [...active, id]
                        : [id];
                    if (open === undefined) set(next);
                    onOpenChange(next);
                  }}
                >
                  {title}
                  <span aria-hidden="true" />
                </button>
              </h3>
              <div id={panel} hidden={!expanded}>
                {content}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
export default Accordion;

export type CollapsibleProps = Pick<AccordionProps, "className" | "style"> & {
  /** Visible heading. */
  title?: ReactNode;
  /** Content shown when expanded. */
  content?: ReactNode;
  /** Prevent changes. */
  disabled?: boolean;
  /** Initially expanded state. */
  defaultOpen?: boolean;
  /** Controlled expanded state. */
  open?: boolean;
  /** Report changes. */
  onOpenChange?: (open: boolean) => void;
};
export function Collapsible({
  title = null,
  content = null,
  disabled = false,
  defaultOpen = false,
  open = undefined,
  onOpenChange = () => {},
  ...rest
}: CollapsibleProps) {
  return (
    <Accordion
      {...rest}
      items={[{ id: "section", title, content, disabled }]}
      defaultOpen={defaultOpen ? ["section"] : []}
      open={open === undefined ? undefined : open ? ["section"] : []}
      onOpenChange={(ids) => onOpenChange(ids.length > 0)}
    />
  );
}
