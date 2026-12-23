"use client";
import { type CSSProperties, useState, Fragment } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type PaginationProps = {
  /** Total pages, minimum one. */
  pageCount?: number;
  /** Initial page for uncontrolled usage. */
  defaultPage?: number;
  /** Controlled one-based page number. */
  page?: number | undefined;
  /** Report requested page changes. */
  onPageChange?: (page: number) => void;
  /** Navigation landmark name. */
  label?: string;
  /** Page button and status prefix. */
  pageLabel?: string;
  /** Previous page control name. */
  previousLabel?: string;
  /** Next page control name. */
  nextLabel?: string;
  /** Block all changes. */
  disabled?: boolean;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Pagination({
  pageCount = 1,
  defaultPage = 1,
  page = undefined,
  onPageChange = () => {},
  label = "Pagination",
  pageLabel = "Page",
  previousLabel = "Previous",
  nextLabel = "Next",
  disabled = false,
  className = "",
  style = {},
}: PaginationProps) {
  const reduced = useReducedMotion();
  const [local, set] = useState(defaultPage),
    total = Math.max(1, Math.floor(pageCount)),
    current = Math.max(1, Math.min(total, Math.floor(page ?? local))),
    pages = [
      ...new Set(
        [1, current - 1, current, current + 1, total].filter(
          (n) => n >= 1 && n <= total,
        ),
      ),
    ];
  function go(n: number) {
    if (current === n || disabled) return;
    if (page === undefined) set(n);
    onPageChange(n);
  }
  return (
    <>
      <style>{`.tx-pagination{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-pagination:focus-visible,.tx-pagination :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-pagination button{cursor:pointer}
 .tx-pagination{font-variant-numeric:tabular-nums;text-align:center}.tx-pagination>div{display:flex;align-items:center;justify-content:center;gap:5px;flex-wrap:wrap}.tx-pagination button{min-width:30px;min-height:34px;border-radius:var(--tx-radius);padding:4px;background:var(--tx-surface)}.tx-pagination button:disabled{color:var(--tx-muted);cursor:default}.tx-pagination button:first-child,.tx-pagination button:last-child{font-size:20px}.tx-pagination button[aria-current]{background:var(--tx-accent);color:var(--tx-accent-ink);font-weight:650}.tx-pagination output{display:block;font-size:13px;color:var(--tx-muted);margin-top:8px}
 @media(prefers-reduced-motion:reduce){.tx-pagination,.tx-pagination *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-pagination,.tx-pagination[data-motion=off],[data-motion=off] .tx-pagination *,.tx-pagination[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <nav
        className={"tx-pagination " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        aria-label={label}
      >
        <div>
          <button
            type="button"
            aria-label={previousLabel}
            disabled={disabled || current === 1}
            onClick={() => go(current - 1)}
          >
            ‹
          </button>
          {pages.map((n, i) => (
            <Fragment key={n}>
              {n - pages[i - 1] > 1 && <span aria-hidden="true">…</span>}
              <button
                type="button"
                aria-current={current === n ? "page" : undefined}
                aria-label={pageLabel + " " + n}
                disabled={disabled}
                onClick={() => go(n)}
              >
                {n}
              </button>
            </Fragment>
          ))}
          <button
            type="button"
            aria-label={nextLabel}
            disabled={disabled || current === total}
            onClick={() => go(current + 1)}
          >
            ›
          </button>
        </div>
        <output>
          {pageLabel} {current} / {total}
        </output>
      </nav>
    </>
  );
}
export default Pagination;
