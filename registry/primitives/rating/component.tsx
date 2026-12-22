"use client";
import { type CSSProperties, useState } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type RatingProps = {
  /** Single decorative marker. */
  glyph?: string;
  /** Name announced with the score. */
  label?: string;
  /** Allow half or whole values. */
  step?: 0.5 | 1;
  /** Initial rating out of five. */
  defaultValue?: number;
  /** Prevent edits. */
  disabled?: boolean;
  /** Receive the chosen score. */
  onValueChange?: (rating: number) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function Rating({
  glyph = "★",
  label = "Trail rating",
  step = 0.5,
  defaultValue = 3.5,
  disabled = false,
  onValueChange = () => {},
  className = "",
  style = {},
}: RatingProps) {
  const reduced = useReducedMotion();
  const [score, set] = useState(
    Math.min(5, Math.max(0, Math.round(defaultValue / step) * step)),
  );
  return (
    <>
      <style>{`.tx-rating{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-rating:focus-visible,.tx-rating :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-rating button{cursor:pointer}
 .tx-rating{display:flex;align-items:center;gap:10px;width:18rem;flex-wrap:wrap}
.tx-rating>div{position:relative;flex:1;min-width:10rem}
.tx-rating span{display:flex;align-items:center;height:44px;transition:transform var(--tx-dur-fast) var(--tx-ease)}
.tx-rating i{font:normal 29px/1 sans-serif;position:relative;text-align:center;flex:1;color:var(--tx-line)}
.tx-rating b{position:absolute;inset:0;font:inherit;color:var(--tx-accent)}
.tx-rating input{opacity:0;position:absolute;inset:0;width:100%;height:100%;cursor:pointer}
.tx-rating>div:has(:focus-visible){outline:2px solid var(--tx-ink);outline-offset:2px}
.tx-rating>div:has(input:active) span{transform:scale(.97)}
.tx-rating output{font:500 13px var(--tx-font-mono);font-variant-numeric:tabular-nums}
.tx-rating input:disabled{cursor:not-allowed}
 @media(prefers-reduced-motion:reduce){.tx-rating,.tx-rating *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-rating,.tx-rating[data-motion=off],[data-motion=off] .tx-rating *,.tx-rating[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-rating " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <div>
          <span aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <i key={i}>
                {glyph}
                <b
                  style={{
                    clipPath:
                      "inset(0 " +
                      (100 - Math.max(0, Math.min(1, score - i)) * 100) +
                      "% 0 0)",
                  }}
                >
                  {glyph}
                </b>
              </i>
            ))}
          </span>
          <input
            aria-label={label}
            type="range"
            disabled={disabled}
            min={0}
            max={5}
            step={step}
            value={score}
            onChange={(e) => {
              set(e.target.valueAsNumber);
              onValueChange(e.target.valueAsNumber);
            }}
          />
        </div>
        <output>{score.toFixed(1)} / 5</output>
      </div>
    </>
  );
}
export default Rating;
