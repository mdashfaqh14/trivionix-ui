"use client";
import { type CSSProperties, type ReactNode, useState } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type TableProps = {
  /** Table title and scroll region name. */
  caption?: string;
  /** Column headings. */
  columns?: ReactNode[];
  /** Row data, beginning with the row heading. */
  rows?: ReactNode[][];
  /** Optional alignment for each column. */
  align?: CSSProperties["textAlign"][];
  /** Indices that support sorting. */
  sortable?: number[];
  /** Current sort header and order when composed with a data table. */
  sort?: { column: number; direction: "ascending" | "descending" } | null;
  /** Alternate row backgrounds. */
  zebra?: boolean;
  /** Start with compact rows. */
  defaultCompact?: boolean;
  /** Report row density changes. */
  onDensityChange?: (compact: boolean) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Table({
  caption = "Field visits",
  columns = ["Site", "Visits", "Km"],
  rows = [
    ["Black Pine", "18", "2.1"],
    ["Saddle", "16", "1.6"],
    ["Fern Gully", "14", "3.2"],
    ["East Bay", "12", "4.6"],
    ["Driftwood", "9", "1.3"],
    ["Slate", "7", "0.8"],
    ["Ledge", "6", "5.1"],
  ],
  sort = null,
  align = [],
  sortable = [],
  zebra = true,
  defaultCompact = false,
  onDensityChange = () => {},
  className = "",
  style = {},
}: TableProps) {
  const reduced = useReducedMotion();
  const [compact, set] = useState(defaultCompact);
  return (
    <>
      <style>{`.tx-table{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-table:focus-visible,.tx-table :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-table button{cursor:pointer}
 .tx-table{width:28rem;font-size:14px}
.tx-table>button{display:flex;align-items:center;gap:8px;padding:7px 10px;border:1px solid var(--tx-line);border-radius:calc(var(--tx-radius)*.6);margin-inline-start:auto;margin-bottom:10px}
.tx-table>button::before{content:"";width:12px;height:8px;border-block:2px solid currentColor}
.tx-table>button[aria-pressed=true]{background:var(--tx-ink);color:var(--tx-surface)}
.tx-table [role=region]{overflow:auto;max-height:220px;border:1px solid var(--tx-line);border-radius:var(--tx-radius)}
.tx-table table{border-collapse:separate;border-spacing:0;width:100%;text-align:right;font-variant-numeric:tabular-nums}
.tx-table caption{padding:10px;text-align:start;font-weight:650}
.tx-table th,.tx-table td{padding:11px 10px;white-space:nowrap;border-bottom:1px solid var(--tx-line)}
.tx-table th:first-child{text-align:start}
.tx-table thead th{position:sticky;top:0;color:var(--tx-surface);background:var(--tx-ink);font-weight:600}
.tx-table tbody th{font-weight:500}
.tx-table[data-zebra=true] tbody tr:nth-child(even){background:var(--tx-surface)}
.tx-table [aria-pressed=true]+div tbody :is(th,td){padding-block:5px}
.tx-table tbody tr:hover{background:var(--tx-surface-2)}
 @media(prefers-reduced-motion:reduce){.tx-table,.tx-table *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-table,.tx-table[data-motion=off],[data-motion=off] .tx-table *,.tx-table[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-table " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        data-zebra={zebra}
      >
        <button
          type="button"
          aria-pressed={compact}
          onClick={() => {
            set(!compact);
            onDensityChange(!compact);
          }}
        >
          Compact rows
        </button>
        <div role="region" aria-label={caption} tabIndex={0}>
          <table>
            <caption>{caption}</caption>
            <thead>
              <tr>
                {columns.map((column, i) => (
                  <th
                    scope="col"
                    key={i}
                    style={{ textAlign: align[i] }}
                    aria-sort={
                      i === sort?.column
                        ? sort.direction
                        : sortable.includes(i)
                          ? "none"
                          : undefined
                    }
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([heading, ...cells], i) => (
                <tr key={i}>
                  <th scope="row" style={{ textAlign: align[0] }}>
                    {heading}
                  </th>
                  {cells.map((value, j) => (
                    <td key={j} style={{ textAlign: align[j + 1] }}>
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
export default Table;
