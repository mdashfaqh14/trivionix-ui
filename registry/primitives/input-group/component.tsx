"use client";
import {
  type CSSProperties,
  useRef,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type InputGroupProps = {
  /** Leading collection label. */
  addon?: ReactNode;
  /** Optional trailing content before the hint. */
  suffix?: ReactNode;
  /** Prompt and accessible search label. */
  placeholder?: string;
  /** Single printable focus key. */
  shortcut?: string;
  /** Receive query changes. */
  onQuery?: (query: string) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function InputGroup({
  addon = "Files",
  suffix = null,
  placeholder = "Find a file",
  shortcut = "/",
  onQuery = () => {},
  className = "",
  style = {},
}: InputGroupProps) {
  const reduced = useReducedMotion();
  const field = useRef<HTMLInputElement>(null),
    [focused, set] = useState(false);
  useEffect(() => {
    function jump(e: KeyboardEvent) {
      if (
        e.key === shortcut &&
        !e.defaultPrevented &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        e.target instanceof Element &&
        !e.target.closest("input,textarea,select,[contenteditable]")
      ) {
        e.preventDefault();
        field.current?.focus();
      }
    }
    document.addEventListener("keydown", jump);
    return () => document.removeEventListener("keydown", jump);
  }, [shortcut]);
  return (
    <>
      <style>{`.tx-input-group{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-input-group:focus-visible,.tx-input-group :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-input-group button{cursor:pointer}
 .tx-input-group{display:flex;align-items:center;background:var(--tx-surface);border:1px solid var(--tx-line);border-radius:var(--tx-radius);padding-inline-end:10px}
.tx-input-group span{padding:14px;border-inline-end:1px solid var(--tx-line);font-weight:650;overflow-wrap:anywhere;min-width:0}
.tx-input-group input{padding-inline:10px;width:12em;min-width:4em;background:transparent}
.tx-input-group input::placeholder{color:var(--tx-muted);opacity:1}
.tx-input-group kbd{font:500 12px/1 var(--tx-font-mono);padding:5px 7px;border:1px solid var(--tx-line);border-bottom-width:3px;border-radius:5px;min-width:4ch;text-align:center;transition:transform var(--tx-dur-fast) var(--tx-ease)}
.tx-input-group:focus-within kbd{transform:translateY(1px);background:var(--tx-surface-2)}
 @media(prefers-reduced-motion:reduce){.tx-input-group,.tx-input-group *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-input-group,.tx-input-group[data-motion=off],[data-motion=off] .tx-input-group *,.tx-input-group[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-input-group " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <span>{addon}</span>
        <input
          ref={field}
          type="search"
          placeholder={placeholder}
          aria-label={placeholder}
          aria-keyshortcuts={shortcut}
          onFocus={() => set(true)}
          onBlur={() => set(false)}
          onChange={(e) => onQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.preventDefault();
              e.currentTarget.value = "";
              onQuery("");
              e.currentTarget.blur();
            }
          }}
        />
        {suffix}
        <kbd>{focused ? "Esc" : shortcut}</kbd>
      </div>
    </>
  );
}
export default InputGroup;
