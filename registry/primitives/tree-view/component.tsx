"use client";
import { type CSSProperties, useRef, useEffect, type ReactNode } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
type Entry = { name: string; children?: Entry[] };
const noop = () => {};
export type TreeViewProps = {
  /** Nested file names and optional child entries. */
  items?: Entry[];
  /** Accessible tree name. */
  label?: string;
  /** Start folders expanded. */
  expanded?: boolean;
  /** Receive the activated entry. */
  onActivate?: (name: string) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function TreeView({
  items = [
    {
      name: "Field notes",
      children: [
        { name: "Readme.md" },
        { name: "Surveys", children: [{ name: "Bay.csv" }] },
      ],
    },
    { name: "Images", children: [{ name: "Pass.jpg" }] },
    { name: "Index.txt" },
  ],
  label = "Project files",
  expanded = false,
  onActivate = noop,
  className = "",
  style = {},
}: TreeViewProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const report = onActivate;
    const all = Array.from(
      root.querySelectorAll<HTMLElement>("[role=treeitem]"),
    );
    const branch = (item: HTMLElement) => item.hasAttribute("aria-expanded");
    const expand = (item: HTMLElement, v: boolean) =>
      item.setAttribute("aria-expanded", String(v));
    function focus(item?: HTMLElement | null) {
      if (!item) return;
      all.forEach((node) => (node.tabIndex = node === item ? 0 : -1));
      item.focus();
    }
    function activate(item: HTMLElement) {
      focus(item);
      all.forEach((node) =>
        node.setAttribute("aria-selected", String(item === node)),
      );
      if (branch(item))
        expand(item, item.getAttribute("aria-expanded") !== "true");
      report(item.getAttribute("data-name") || "");
    }
    function click(e: MouseEvent) {
      const item = (e.target as Element).closest<HTMLElement>(
        "[role=treeitem]",
      );
      if (item) activate(item);
    }
    let prefix = "",
      last = 0;
    function key(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const visible = all.filter((node) => node.getClientRects().length),
        item = e.target as HTMLElement,
        i = visible.indexOf(item);
      if (i < 0) return;
      const open = item.getAttribute("aria-expanded") === "true";
      switch (e.key) {
        case "ArrowDown":
          focus(visible[i + 1]);
          break;
        case "ArrowUp":
          focus(visible[i - 1]);
          break;
        case "ArrowRight":
          if (open) focus(visible[i + 1]);
          else if (branch(item)) expand(item, true);
          break;
        case "ArrowLeft":
          if (open) expand(item, false);
          else
            focus(item.parentElement?.closest<HTMLElement>("[role=treeitem]"));
          break;
        case "Home":
          focus(visible[0]);
          break;
        case "End":
          focus(visible.at(-1));
          break;
        case "*":
          all
            .filter(
              (node) =>
                node.parentElement === item.parentElement && branch(node),
            )
            .forEach((node) => expand(node, true));
          break;
        case "Enter":
        case " ":
          activate(item);
          break;
        default:
          if (e.key.length !== 1) return;
          prefix =
            (e.timeStamp - last > 650 ? "" : prefix) + e.key.toLowerCase();
          last = e.timeStamp;
          const ordered = visible.slice(i + 1).concat(visible.slice(0, i + 1));
          const match = () =>
            ordered.find((node) =>
              node.getAttribute("data-name")?.toLowerCase().startsWith(prefix),
            );
          let hit = match();
          if (!hit) {
            prefix = e.key.toLowerCase();
            hit = match();
          }
          focus(hit);
      }
      e.preventDefault();
    }
    root.addEventListener("click", click);
    root.addEventListener("keydown", key);
    return () => {
      root.removeEventListener("click", click);
      root.removeEventListener("keydown", key);
    };
  }, [items, onActivate, expanded]);
  function render(nodes: Entry[], depth = 0): ReactNode {
    return nodes.map(({ name, children }, i) => (
      <li
        key={name}
        role="treeitem"
        aria-selected="false"
        data-name={name}
        aria-expanded={children?.length ? expanded : undefined}
        tabIndex={!depth && !i ? 0 : -1}
      >
        <span>{name}</span>
        {!!children?.length && (
          <ul role="group">{render(children, depth + 1)}</ul>
        )}
      </li>
    ));
  }
  return (
    <>
      <style>{`.tx-tree-view{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-tree-view:focus-visible,.tx-tree-view :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-tree-view button{cursor:pointer}
 .tx-tree-view,.tx-tree-view ul{list-style:none;padding:0;margin:0}.tx-tree-view{width:100%}.tx-tree-view ul{margin-left:14px;padding-left:12px;border-left:1px solid var(--tx-line)}.tx-tree-view span{display:block;cursor:pointer;border-radius:var(--tx-radius);padding:7px;overflow-wrap:anywhere}.tx-tree-view [aria-expanded=false]>ul{display:none}.tx-tree-view span::before{content:"·" / "";display:inline-block;width:20px}.tx-tree-view [aria-expanded=false]>span::before{content:"▸" / ""}.tx-tree-view [aria-expanded=true]>span::before{content:"▾" / ""}.tx-tree-view span:hover{background:var(--tx-surface)}.tx-tree-view [aria-selected=true]>span{background:var(--tx-accent);color:var(--tx-accent-ink)}.tx-tree-view li:focus-visible{outline:none}.tx-tree-view li:focus-visible>span{outline:2px solid var(--tx-ink);outline-offset:1px}
 @media(prefers-reduced-motion:reduce){.tx-tree-view,.tx-tree-view *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-tree-view,.tx-tree-view[data-motion=off],[data-motion=off] .tx-tree-view *,.tx-tree-view[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <ul
        className={"tx-tree-view " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        role="tree"
        ref={ref}
        aria-label={label}
      >
        {render(items)}
      </ul>
    </>
  );
}
export default TreeView;
