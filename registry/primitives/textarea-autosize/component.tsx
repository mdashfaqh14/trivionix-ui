"use client";
import {
  type CSSProperties,
  useState,
  useId,
  useRef,
  useLayoutEffect,
} from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type TextareaAutosizeProps = {
  /** Visible field name. */
  label?: string;
  /** Maximum number of UTF-16 code units. */
  limit?: number;
  /** Initial note. */
  defaultValue?: string;
  /** Submitted field name. */
  name?: string;
  /** Receive the edited note. */
  onValueChange?: (value: string) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function TextareaAutosize({
  label = "Field note",
  limit = 240,
  defaultValue = "Survey the north ridge before sunset.",
  name = "note",
  onValueChange = () => {},
  className = "",
  style = {},
}: TextareaAutosizeProps) {
  const reduced = useReducedMotion();
  const id = useId(),
    ref = useRef<HTMLTextAreaElement>(null),
    max = Math.max(0, Math.floor(limit));
  const [value, set] = useState(() => defaultValue.slice(0, max));
  useLayoutEffect(() => {
    if (CSS.supports("field-sizing", "content")) return;
    const field = ref.current!;
    function resize() {
      field.style.height = "auto";
      field.style.height = field.scrollHeight + "px";
    }
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(field.parentElement!);
    return () => observer.disconnect();
  }, [value]);
  return (
    <>
      <style>{`.tx-textarea-autosize{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-textarea-autosize:focus-visible,.tx-textarea-autosize :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-textarea-autosize button{cursor:pointer}
 .tx-textarea-autosize{width:24rem;background:var(--tx-surface);border:1px solid var(--tx-line);border-radius:var(--tx-radius);padding:16px}
.tx-textarea-autosize header{display:flex;align-items:center;justify-content:space-between;gap:10px;font-weight:650}
.tx-textarea-autosize output{font:500 12px/1.5 var(--tx-font-mono);color:var(--tx-muted);font-variant-numeric:tabular-nums}
.tx-textarea-autosize textarea{display:block;field-sizing:content;min-height:3em;width:100%;background:transparent;resize:none;overflow:hidden;line-height:1.5;margin-top:12px}
.tx-textarea-autosize label::before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;margin-inline-end:8px;background:var(--tx-accent);transition:transform var(--tx-dur-fast) var(--tx-ease)}
.tx-textarea-autosize:focus-within label::before{transform:scale(1.4)}
 @media(prefers-reduced-motion:reduce){.tx-textarea-autosize,.tx-textarea-autosize *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-textarea-autosize,.tx-textarea-autosize[data-motion=off],[data-motion=off] .tx-textarea-autosize *,.tx-textarea-autosize[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-textarea-autosize " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <header>
          <label htmlFor={id}>{label}</label>
          <output id={id + "-count"}>
            {value.length} / {max}
          </output>
        </header>
        <textarea
          id={id}
          ref={ref}
          rows={2}
          value={value}
          maxLength={max}
          name={name}
          aria-describedby={id + "-count"}
          onChange={(e) => {
            set(e.target.value);
            onValueChange(e.target.value);
          }}
        />
      </div>
    </>
  );
}
export default TextareaAutosize;
