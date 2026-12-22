"use client";
import { type CSSProperties, useState } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import Table from "../table/component";
export type DataTableProps = {
  /** Site, visit count and distance. Site names must be unique. */
  rows?: [string, number, number][];
  /** Maximum sites per page. */
  pageSize?: number;
  /** Receive selected site names across pages. */
  onSelectionChange?: (sites: string[]) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function DataTable({
  rows = [
    ["Saddle", 16, 2],
    ["Bay", 8, 5],
    ["Ledge", 12, 4],
    ["Pine", 24, 3],
  ],
  pageSize = 2,
  onSelectionChange = () => {},
  className = "",
  style = {},
}: DataTableProps) {
  const reduced = useReducedMotion();
  const names = ["Site", "Visits", "Km"];
  const [km, setKm] = useState(true),
    [query, setQuery] = useState(""),
    [col, setCol] = useState(-1),
    [desc, setDesc] = useState(false),
    [page, go] = useState(0),
    [selected, choose] = useState<string[]>([]);
  const filtered = rows.filter((row) =>
    row[0].toLowerCase().includes(query.toLowerCase()),
  );
  if (col >= 0)
    filtered.sort(
      (a, b) =>
        String(a[col]).localeCompare(String(b[col]), "en", { numeric: true }) *
        (desc ? -1 : 1),
    );
  const limit = Math.max(1, Math.floor(pageSize)),
    pages = Math.ceil(filtered.length / limit),
    current = Math.max(0, Math.min(page, pages - 1)),
    start = current * limit;
  return (
    <>
      <style>{`.tx-data-table{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-data-table:focus-visible,.tx-data-table :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-data-table button{cursor:pointer}
 .tx-data-table{width:100%;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}.tx-data-table>label:first-child{display:grid;gap:4px}.tx-data-table input[type=search]{border:1px solid var(--tx-muted);border-radius:var(--tx-radius);padding:7px;min-width:0;width:100%}.tx-data-table input{accent-color:var(--tx-accent)}.tx-data-table footer{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px;font-variant-numeric:tabular-nums}.tx-data-table footer button{padding:6px;background:var(--tx-surface-2);border-radius:var(--tx-radius)}.tx-data-table button:disabled{color:var(--tx-muted);cursor:default}.tx-data-table thead button{text-decoration:underline;text-underline-offset:4px}
 @media(prefers-reduced-motion:reduce){.tx-data-table,.tx-data-table *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-data-table,.tx-data-table[data-motion=off],[data-motion=off] .tx-data-table *,.tx-data-table[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-data-table " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <label>
          Filter sites
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              go(0);
            }}
          />
        </label>
        <label>
          <input
            type="checkbox"
            checked={km}
            onChange={() => {
              setKm(!km);
              if (col === 2) setCol(-1);
            }}
          />{" "}
          Show km
        </label>
        <Table
          caption="Field visits"
          sort={{ column: col, direction: desc ? "descending" : "ascending" }}
          columns={names.slice(0, km ? 3 : 2).map((name, i) => (
            <button
              type="button"
              key={i}
              onClick={() => {
                setDesc(col === i && !desc);
                setCol(i);
                go(0);
              }}
            >
              {name}
              {col === i ? (desc ? " ↓" : " ↑") : ""}
            </button>
          ))}
          rows={filtered
            .slice(start, start + limit)
            .map(([site, count, distance]) => [
              <label key={site}>
                <input
                  type="checkbox"
                  checked={selected.includes(site)}
                  onChange={() => {
                    const next = selected.includes(site)
                      ? selected.filter((s) => s !== site)
                      : [...selected, site];
                    choose(next);
                    onSelectionChange(next);
                  }}
                />{" "}
                {site}
              </label>,
              count,
              ...(km ? [distance] : []),
            ])}
        />
        <footer>
          <button
            type="button"
            disabled={!current}
            onClick={() => go(current - 1)}
          >
            Back
          </button>
          <output>
            {filtered.length ? current + 1 + " / " + pages : "No sites"} ·{" "}
            {selected.length} selected
          </output>
          <button
            type="button"
            disabled={current + 1 >= pages}
            onClick={() => go(current + 1)}
          >
            Next
          </button>
        </footer>
      </div>
    </>
  );
}
export default DataTable;
