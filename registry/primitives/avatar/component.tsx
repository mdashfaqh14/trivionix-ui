"use client";
import { type CSSProperties, useState, useId } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type AvatarProps = {
  /** People shown in order with optional image URLs. */
  members?: { name: string; src?: string }[];
  /** Portrait size. */
  size?: "sm" | "md";
  /** Presence indicator for a single portrait. */
  status?: "none" | "online" | "away" | "offline";
  /** Make a group a roster disclosure. */
  interactive?: boolean;
  /** Portrait count before the overflow indicator. */
  limit?: number;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Avatar({
  members = [{ name: "Aster Vale" }],
  size = "md",
  status = "none",
  interactive = false,
  limit = 3,
  className = "",
  style = {},
}: AvatarProps) {
  const reduced = useReducedMotion();
  const [open, set] = useState(false),
    id = useId(),
    count = Math.max(1, Math.floor(limit)),
    group = members.length > 1;
  const names = members.map((member) => member.name);
  const label =
    names.length > 2
      ? names.slice(0, 2).join(", ") + " and " + (names.length - 2) + " more"
      : names.join(" and ") || "Unknown member";
  const faces = (
    <>
      {members.slice(0, count).map(({ name, src }, i) => {
        const initials = name
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((word) => word[0])
          .join("")
          .toUpperCase();
        return (
          <span
            key={i}
            className="person"
            aria-hidden="true"
            data-status={group ? undefined : status}
          >
            <span
              className="portrait"
              data-initials={group ? initials : undefined}
            >
              {!group && initials}
              {src && (
                // Native images keep the copied component framework independent.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  ref={(node) => {
                    if (node?.complete && !node.naturalWidth)
                      node.hidden = true;
                  }}
                  key={src}
                  src={src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  onError={(event) => {
                    event.currentTarget.hidden = true;
                  }}
                />
              )}
            </span>
          </span>
        );
      })}
      {members.length > count && (
        <span className="person" aria-hidden="true">
          <span
            className="portrait"
            data-initials={"+" + (members.length - count)}
          />
        </span>
      )}
    </>
  );
  return (
    <>
      <style>{`.tx-avatar{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-avatar:focus-visible,.tx-avatar :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-avatar button{cursor:pointer}
 .tx-avatar .stack{display:flex;flex-wrap:wrap;justify-content:center;padding:4px;border-radius:var(--tx-radius)}
.tx-avatar .person{display:block;position:relative;width:50px;aspect-ratio:1;transition:transform var(--tx-dur-fast) var(--tx-ease)}
.tx-avatar .portrait{position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;background:var(--tx-ink);color:var(--tx-canvas);border-radius:50%;font-weight:650;border:3px solid var(--tx-canvas)}
.tx-avatar .portrait[data-initials]::before{content:attr(data-initials)}
.tx-avatar img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.tx-avatar .person+.person{margin-inline-start:-10px}
.tx-avatar .person:nth-child(even) .portrait{background:var(--tx-surface-2);color:var(--tx-ink)}
.tx-avatar .person:first-child .portrait{background:var(--tx-accent);color:var(--tx-accent-ink)}
.tx-avatar[data-size=sm] .person{width:38px;font-size:12px}
.tx-avatar [data-status]:not([data-status=none])::after{content:"";position:absolute;right:0;bottom:0;width:28%;aspect-ratio:1;border-radius:50%;border:2px solid var(--tx-canvas);background:var(--tx-ink)}
.tx-avatar [data-status=away]::after{background:linear-gradient(90deg,var(--tx-ink) 50%,var(--tx-canvas) 50%)!important}
.tx-avatar [data-status=offline]::after{box-shadow:inset 0 0 0 2px var(--tx-ink);background:var(--tx-canvas)!important}
.tx-avatar button:is(:hover,:focus-visible) .person{transform:translateY(-2px)}
.tx-avatar ul{padding:10px;margin:8px 0 0;list-style:none;background:var(--tx-surface);border-radius:var(--tx-radius);overflow-wrap:anywhere}
.tx-avatar li{padding:3px}
 @media(prefers-reduced-motion:reduce){.tx-avatar,.tx-avatar *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-avatar,.tx-avatar[data-motion=off],[data-motion=off] .tx-avatar *,.tx-avatar[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-avatar " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        data-size={size}
      >
        {group && interactive ? (
          <>
            <button
              type="button"
              className="stack"
              aria-label={label}
              aria-controls={id}
              aria-expanded={open}
              onClick={() => set(!open)}
              onKeyDown={(e) => {
                if (e.key === "Escape") set(false);
              }}
            >
              {faces}
            </button>
            <ul id={id} hidden={!open}>
              {members.map(({ name }, i) => (
                <li key={i}>{name}</li>
              ))}
            </ul>
          </>
        ) : (
          <span
            className="stack"
            role={group ? "group" : "img"}
            aria-label={label}
            aria-description={!group && status !== "none" ? status : undefined}
          >
            {faces}
          </span>
        )}
      </div>
    </>
  );
}
export default Avatar;
