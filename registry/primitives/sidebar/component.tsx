"use client";
import {
  type CSSProperties,
  useRef,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";
import Drawer from "../drawer/component";
const sizes = [0.65, 0.85, 1];
export type SidebarProps = {
  /** Named links and their icons. */
  items?: { label: string; href: string; icon: ReactNode; current?: boolean }[];
  /** Navigation label and sheet opener. */
  label?: string;
  /** Content pane style. */
  variant?: "standard" | "inset";
  /** Switch automatically at 640px or force a layout. */
  mode?: "auto" | "rail" | "sheet";
  /** Initially display only icons in rail mode. */
  defaultCollapsed?: boolean;
  /** Content beside the sidebar. */
  content?: ReactNode;
  /** Report rail changes. */
  onCollapseChange?: (collapsed: boolean) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Sidebar({
  items = [],
  label = "Navigation",
  variant = "standard",
  mode = "auto",
  defaultCollapsed = false,
  content = null,
  onCollapseChange = () => {},
  className = "",
  style = {},
}: SidebarProps) {
  const reduced = useReducedMotion();
  const host = useRef<HTMLDivElement>(null),
    [collapsed, set] = useState(defaultCollapsed);
  useEffect(() => {
    const desktop = matchMedia("(min-width:641px)");
    const sync = () => {
      if (mode === "rail" || (mode === "auto" && desktop.matches))
        host.current?.querySelector("dialog")?.close();
    };
    sync();
    desktop.addEventListener("change", sync);
    return () => desktop.removeEventListener("change", sync);
  }, [mode]);
  const links = (
    <nav aria-label={label}>
      {items.map(({ href, label, icon, current }) => (
        <a
          key={href}
          href={href}
          title={label}
          aria-label={label}
          aria-current={current ? "page" : undefined}
          onClick={(e) => e.currentTarget.closest("dialog")?.close()}
        >
          {icon}
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
  return (
    <>
      <style>{`.tx-sidebar{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-sidebar:focus-visible,.tx-sidebar :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-sidebar button{cursor:pointer}
 .tx-sidebar{width:100%;display:flex;align-items:stretch;background:var(--tx-surface);overflow-wrap:anywhere;border-radius:var(--tx-radius);border:1px solid var(--tx-line)}.tx-sidebar .rail{padding:8px;max-width:65%;border-right:1px solid var(--tx-line)}.tx-sidebar .rail>button,.tx-sidebar nav a{display:flex;align-items:center;gap:8px;color:var(--tx-ink);padding:9px;border-radius:var(--tx-radius);text-decoration:none}.tx-sidebar nav a:hover,.tx-sidebar .rail>button:hover{background:var(--tx-surface-2)}.tx-sidebar nav a[aria-current]{color:var(--tx-accent-ink);background:var(--tx-accent)}.tx-sidebar [data-collapsed=true] a span{display:none}.tx-sidebar svg{flex:none}.tx-sidebar nav{margin-top:8px;display:grid;gap:4px}.tx-sidebar .pane{padding:14px;flex:1;min-width:0;font-weight:650}.tx-sidebar[data-variant=inset] .pane{background:var(--tx-canvas);border-radius:var(--tx-radius);margin:6px}.tx-sidebar[data-variant=inset] .rail{border:none}.tx-sidebar .sheet{padding:10px}.tx-sidebar[data-mode=rail] .sheet,.tx-sidebar[data-mode=sheet] .rail{display:none}@media(min-width:641px){.tx-sidebar[data-mode=auto] .sheet{display:none}}@media(max-width:640px){.tx-sidebar[data-mode=auto] .rail{display:none}}
 @media(prefers-reduced-motion:reduce){.tx-sidebar,.tx-sidebar *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-sidebar,.tx-sidebar[data-motion=off],[data-motion=off] .tx-sidebar *,.tx-sidebar[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-sidebar " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        ref={host}
        data-mode={mode}
        data-variant={variant}
      >
        <div className="sheet">
          <Drawer
            side="left"
            title={label}
            trigger={label}
            snapPoints={sizes}
            content={links}
          />
        </div>
        <div className="rail" data-collapsed={collapsed}>
          <button
            type="button"
            aria-expanded={!collapsed}
            aria-label={collapsed ? "Expand" : "Collapse"}
            onClick={() => {
              set(!collapsed);
              onCollapseChange(!collapsed);
            }}
          >
            <svg
              aria-hidden="true"
              width="19"
              height="19"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M2 3h16v14H2z M8 3v14" />
            </svg>
          </button>
          {links}
        </div>
        <div className="pane">{content}</div>
      </div>
    </>
  );
}
export default Sidebar;
