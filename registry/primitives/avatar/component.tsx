"use client";
import { type CSSProperties, useId, useState } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type AvatarProps = {
  /** Portrait names and optional image URLs. */
  members?: { name: string; src?: string }[];
  /** Portrait diameter. */
  size?: "sm" | "md";
  /** Number of portraits before the overflow count. */
  limit?: number;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Avatar({
  members = [{ name: "Aster Vale" }],
  size = "md",
  limit = 3,
  className = "",
  style = {},
}: AvatarProps) {
  const reduced = useReducedMotion();
  const [open, set] = useState(false),
    id = useId(),
    count = Math.max(1, Math.floor(limit));
  return (
    <>
      <style>{`.tx-avatar{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-avatar:focus-visible,.tx-avatar :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-avatar button{cursor:pointer}
 .tx-avatar button{display:flex;flex-wrap:wrap;justify-content:center;padding:4px;border-radius:var(--tx-radius)}
.tx-avatar button>span{display:grid;place-items:center;position:relative;width:50px;aspect-ratio:1;background:var(--tx-ink);color:var(--tx-canvas);border:3px solid var(--tx-canvas);border-radius:50%;font-weight:650;overflow:hidden;transition:transform var(--tx-dur-fast) var(--tx-ease)}
.tx-avatar button>span+span{margin-inline-start:-10px}
.tx-avatar button>span:nth-child(even){background:var(--tx-surface-2);color:var(--tx-ink)}
.tx-avatar button>span:first-child{background:var(--tx-accent);color:var(--tx-accent-ink)}
.tx-avatar[data-size=sm] button>span{width:38px;font-size:12px}
.tx-avatar .photo{position:absolute;inset:0;background:center/cover no-repeat}
.tx-avatar button:is(:hover,:focus-visible)>span{transform:translateY(-2px)}
.tx-avatar ul{padding:10px;margin:8px 0 0;list-style:none;background:var(--tx-surface);border-radius:var(--tx-radius);overflow-wrap:anywhere}
.tx-avatar li{padding:3px}
 @media(prefers-reduced-motion:reduce){.tx-avatar,.tx-avatar *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-avatar,.tx-avatar[data-motion=off],[data-motion=off] .tx-avatar *,.tx-avatar[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-avatar " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        data-size={size}
        onKeyDown={(e) => {
          if (e.key === "Escape") set(false);
        }}
      >
        <button
          type="button"
          title={members.length > 1 ? "Show crew" : "Show profile"}
          aria-controls={id}
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {members.slice(0, count).map(({ name, src }, i) => (
            <span key={i}>
              {name
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((word) => word[0])
                .join("")
                .toUpperCase()}
              {src && (
                <span
                  className="photo"
                  style={{
                    backgroundImage: "url(" + JSON.stringify(src) + ")",
                  }}
                />
              )}
            </span>
          ))}
          {members.length > count && <span>+{members.length - count}</span>}
        </button>
        <ul id={id} hidden={!open}>
          {members.map(({ name }, i) => (
            <li key={i}>{name}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
export default Avatar;
