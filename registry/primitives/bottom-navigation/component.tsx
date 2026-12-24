"use client";
import { type CSSProperties, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type BottomNavigationProps = {
  /** Destinations with icons and optional link targets. */
  items?: {
    id: string;
    label: string;
    icon: ReactNode;
    href?: string;
    disabled?: boolean;
  }[];
  /** Navigation landmark name. */
  label?: string;
  /** Show all labels or just the current label. */
  variant?: "labeled" | "compact";
  /** Controlled active destination. */
  current?: string | undefined;
  /** Initial active destination. */
  defaultCurrent?: string | undefined;
  /** Receive the activated destination. */
  onNavigate?: (id: string) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function BottomNavigation({
  items = [],
  label = "Destinations",
  variant = "labeled",
  current = undefined,
  defaultCurrent = undefined,
  onNavigate = () => {},
  className = "",
  style = {},
}: BottomNavigationProps) {
  const reduced = useReducedMotion();
  const [value, set] = useState(defaultCurrent),
    active = current ?? value ?? items.find((item) => !item.disabled)?.id;
  if (!items.length) return null;
  return (
    <>
      <style>{`.tx-bottom-navigation{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-bottom-navigation:focus-visible,.tx-bottom-navigation :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-bottom-navigation button{cursor:pointer}
 .tx-bottom-navigation{position:sticky;bottom:0;width:100%;display:flex;gap:4px;background:var(--tx-surface);padding:6px 6px calc(6px + env(safe-area-inset-bottom));border-radius:var(--tx-radius);border:1px solid var(--tx-line)}.tx-bottom-navigation :is(a,button){min-width:0;flex:1;display:grid;place-items:center;align-content:center;gap:4px;min-height:58px;overflow-wrap:anywhere;border-radius:var(--tx-radius);font-size:13px;text-decoration:none;color:inherit}.tx-bottom-navigation svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linejoin:round}.tx-bottom-navigation [aria-current]{color:var(--tx-accent-ink);background:var(--tx-accent)}.tx-bottom-navigation[data-variant=compact] :not([aria-current])>span{display:none}.tx-bottom-navigation button:disabled{cursor:default;color:var(--tx-muted)}
 @media(prefers-reduced-motion:reduce){.tx-bottom-navigation,.tx-bottom-navigation *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-bottom-navigation,.tx-bottom-navigation[data-motion=off],[data-motion=off] .tx-bottom-navigation *,.tx-bottom-navigation[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <nav
        className={"tx-bottom-navigation " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        data-variant={variant}
        aria-label={label}
      >
        {items.map(({ id, label, icon, disabled, href }) => {
          const props = {
            "aria-label": label,
            "aria-current": id === active ? ("page" as const) : undefined,
            onClick: () => {
              if (current === undefined) set(id);
              onNavigate(id);
            },
          };
          const content = (
            <>
              {icon}
              <span>{label}</span>
            </>
          );
          return href && !disabled ? (
            <a key={id} href={href} {...props}>
              {content}
            </a>
          ) : (
            <button type="button" key={id} disabled={disabled} {...props}>
              {content}
            </button>
          );
        })}
      </nav>
    </>
  );
}
export default BottomNavigation;
