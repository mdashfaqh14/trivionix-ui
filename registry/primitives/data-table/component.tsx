"use client";
import { type ReactNode, type CSSProperties, useState } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import Table from "../table/component";

export type Column<T> = {
  /** Stable key for visibility and sorting. */
  id: string;
  /** Visible header and sort name. */
  header: string;
  /** Render a cell. */
  accessor: (row: T) => ReactNode;
  /** Sort key when the rendered node is not a scalar. */
  sortValue?: (row: T) => string | number;
  /** Allow sorting. Defaults to false. */
  sortable?: boolean;
  /** Allow hiding in the columns menu. */
  hideable?: boolean;
  /** Header and cell alignment, default left. */
  align?: CSSProperties["textAlign"];
};
export type DataTableProps<T> = {
  /** Ordered field definitions. */
  columns: Column<T>[];
  /** Data to filter, sort and paginate. */
  rows: T[];
  /** Stable unique identity across all pages. */
  getRowId: (row: T) => string;
  /** Accessible table title. */
  caption?: string;
  /** Search label and placeholder. */
  filterPlaceholder?: string;
  /** Override the case-insensitive text search. */
  filter?: (row: T, query: string) => boolean;
  /** Maximum number of records per page. */
  pageSize?: number;
  /** Enable row, page and matching selection. */
  selectable?: boolean;
  /** Controlled selection by ID. */
  selected?: string[];
  /** Initial uncontrolled selection. */
  defaultSelected?: string[];
  /** Reports the new selection across pages. */
  onSelectionChange?: (ids: string[]) => void;
  /** Content when no records match. */
  emptyState?: ReactNode;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function DataTable<T>({
  columns,
  rows,
  getRowId,
  caption = "Records",
  filterPlaceholder = "Filter records",
  filter,
  pageSize = 10,
  selectable = false,
  selected,
  defaultSelected = [],
  onSelectionChange,
  emptyState = "No results",
  className = "",
  style = {},
}: DataTableProps<T>) {
  const reduced = useReducedMotion();
  const [local, setLocal] = useState(defaultSelected);
  const [hidden, hide] = useState<string[]>([]);
  const [query, search] = useState("");
  const [page, go] = useState(0);
  const [sort, order] = useState<{
    id: string;
    direction: "ascending" | "descending";
  } | null>(null);
  const visible = columns.filter((c) => !hidden.includes(c.id));
  const choices = columns.filter((c) => c.hideable);
  const currentSort = visible.find((c) => c.id === sort?.id);
  const value = (c: Column<T>, r: T) => c.sortValue?.(r) ?? c.accessor(r);
  const matches = rows.filter(
    (r) =>
      !query ||
      (filter
        ? filter(r, query)
        : columns.some((c) =>
            String(value(c, r) ?? "")
              .toLowerCase()
              .includes(query.toLowerCase()),
          )),
  );
  if (currentSort)
    matches.sort((a, b) => {
      const left = value(currentSort, a),
        right = value(currentSort, b);
      const delta =
        typeof left === "number" && typeof right === "number"
          ? left - right
          : String(left).localeCompare(String(right), undefined, {
              numeric: true,
            });
      return sort?.direction === "descending" ? -delta : delta;
    });
  const limit = Math.max(1, Math.floor(pageSize)),
    pages = Math.max(1, Math.ceil(matches.length / limit)),
    current = Math.min(page, pages - 1);
  const slice = matches.slice(current * limit, (current + 1) * limit);
  const ids = new Set(selected ?? local);
  const count = slice.filter((r) => ids.has(getRowId(r))).length;
  function select(items: T[], checked: boolean) {
    const result = new Set(ids);
    for (const item of items) {
      const id = getRowId(item);
      if (checked) result.add(id);
      else result.delete(id);
    }
    const next = [...result];
    if (selected === undefined) setLocal(next);
    onSelectionChange?.(next);
  }
  return (
    <>
      <style>{`.tx-data-table{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
.tx-data-table .tx-table{width:100%}.tx-data-table button,.tx-data-table summary{cursor:pointer}.tx-data-table :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}.tx-data-table thead :focus-visible{outline-color:var(--tx-surface)}
.tx-data-table input[type=search]{width:100%;min-width:0;background:var(--tx-surface);color:var(--tx-ink);border:1px solid var(--tx-muted);border-radius:var(--tx-radius);padding:9px}.tx-data-table input::placeholder{color:var(--tx-muted);opacity:1}.tx-data-table input[type=checkbox]{margin-inline-end:7px;accent-color:var(--tx-accent)}.tx-data-table details label{display:block;margin-top:8px}.tx-data-table thead button{text-decoration:underline;text-underline-offset:3px}
.tx-data-table footer{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap}.tx-data-table footer button,.tx-data-table>button{padding:7px 12px;background:var(--tx-surface);border-radius:var(--tx-radius)}.tx-data-table button:disabled{cursor:default;color:var(--tx-muted)}.tx-data-table output,.tx-data-table footer{font-size:14px;font-variant-numeric:tabular-nums}`}</style>
      <div
        className={"tx-data-table " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <input
          type="search"
          aria-label={filterPlaceholder}
          placeholder={filterPlaceholder}
          value={query}
          onChange={(e) => {
            search(e.target.value);
            go(0);
          }}
        />
        {!!choices.length && (
          <details>
            <summary>Columns</summary>
            {choices.map((c) => (
              <label key={c.id}>
                <input
                  type="checkbox"
                  checked={!hidden.includes(c.id)}
                  disabled={visible.length === 1 && visible[0] === c}
                  onChange={(e) => {
                    hide(
                      e.target.checked
                        ? hidden.filter((id) => id !== c.id)
                        : [...hidden, c.id],
                    );
                    if (sort?.id === c.id) order(null);
                  }}
                />
                {c.header}
              </label>
            ))}
          </details>
        )}
        <Table
          caption={caption}
          align={visible.map((c) => c.align ?? "left")}
          sortable={visible.flatMap((c, i) => (c.sortable ? [i] : []))}
          sort={
            sort && {
              column: visible.findIndex((c) => c.id === sort.id),
              direction: sort.direction,
            }
          }
          columns={visible.map((c, i) => {
            const direction = c.id === sort?.id ? sort.direction : null;
            const next = direction === "ascending" ? "descending" : "ascending";
            return (
              <span key={c.id}>
                {!i && selectable && (
                  <input
                    type="checkbox"
                    aria-label="Select current page"
                    checked={count > 0 && count === slice.length}
                    disabled={!slice.length}
                    ref={(el) => {
                      if (el)
                        el.indeterminate = count > 0 && count < slice.length;
                    }}
                    onChange={(e) => select(slice, e.target.checked)}
                  />
                )}
                {c.sortable ? (
                  <button
                    type="button"
                    aria-label={"Sort by " + c.header + ", " + next}
                    onClick={() => {
                      order({ id: c.id, direction: next });
                      go(0);
                    }}
                  >
                    {c.header}
                    {direction === "ascending" ? " ↑" : direction ? " ↓" : ""}
                  </button>
                ) : (
                  c.header
                )}
              </span>
            );
          })}
          rows={slice.map((row) =>
            visible.map((c, i) => (
              <span key={c.id}>
                {!i && selectable && (
                  <input
                    type="checkbox"
                    aria-label={"Select " + getRowId(row)}
                    checked={ids.has(getRowId(row))}
                    onChange={(e) => select([row], e.target.checked)}
                  />
                )}
                {c.accessor(row)}
              </span>
            )),
          )}
        />
        {!matches.length && <div>{emptyState}</div>}
        {selectable && matches.length > 0 && (
          <button type="button" onClick={() => select(matches, true)}>
            Select all {matches.length} matching
          </button>
        )}
        <output>
          {matches.length} {matches.length === 1 ? "result" : "results"}
          {selectable ? " · " + ids.size + " selected" : ""}
        </output>
        <footer>
          <button
            type="button"
            disabled={!current}
            onClick={() => go(current - 1)}
          >
            Back
          </button>
          <span>
            {current + 1} / {pages}
          </span>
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
