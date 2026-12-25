"use client";
import { type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type CardProps = {
  /** Leading heading or metadata. */
  header?: ReactNode;
  /** Full-width illustration or image. */
  media?: ReactNode;
  /** Main content. */
  body?: ReactNode;
  /** Trailing information or actions. */
  footer?: ReactNode;
  /** Enable a full-card link with this destination. */
  href?: string | undefined;
  /** Accessible name for the destination, defaulting to heading text or the URL. */
  linkLabel?: string | undefined;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Card({
  header = null,
  media = null,
  body = null,
  footer = null,
  href = undefined,
  linkLabel = undefined,
  className = "",
  style = {},
}: CardProps) {
  const reduced = useReducedMotion();

  return (
    <>
      <style>{`.tx-card{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-card:focus-visible,.tx-card :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-card button{cursor:pointer}
 .tx-card{position:relative;isolation:isolate;width:100%;background:var(--tx-surface);border:1px solid var(--tx-line);border-radius:var(--tx-radius);overflow-wrap:anywhere}.tx-card>header,.tx-card>footer,.tx-card>[data-body]{padding:14px 16px}.tx-card>header{font-size:18px;font-weight:650}.tx-card>footer{font-size:13px;color:var(--tx-muted);border-top:1px solid var(--tx-line)}.tx-card>[data-media]{background:var(--tx-surface-2);overflow:hidden}.tx-card>[data-media]>:is(img,svg){display:block;max-width:100%;height:auto}.tx-card>a{position:absolute;inset:0;border-radius:inherit;z-index:1}.tx-card:has(>a):hover{border-color:var(--tx-ink)}.tx-card:has(>a)>footer{color:var(--tx-ink);text-decoration:underline;text-underline-offset:3px}.tx-card>:not(a) :is(a,button,input,select,textarea,[tabindex]){position:relative;z-index:2}
 @media(prefers-reduced-motion:reduce){.tx-card,.tx-card *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-card,.tx-card[data-motion=off],[data-motion=off] .tx-card *,.tx-card[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <article
        className={"tx-card " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        {header != null && <header>{header}</header>}
        {media != null && <div data-media>{media}</div>}
        {body != null && <div data-body>{body}</div>}
        {footer != null && <footer>{footer}</footer>}
        {href && (
          <a
            href={href}
            aria-label={
              linkLabel || (typeof header === "string" && header) || href
            }
          />
        )}
      </article>
    </>
  );
}
export default Card;
