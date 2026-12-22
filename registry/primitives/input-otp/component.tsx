"use client";
import { type CSSProperties, useId, useRef, useState } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type InputOtpProps = {
  /** Accessible group label. */
  label?: string;
  /** Number of digits, from four to eight. */
  length?: number;
  /** Initial digits. */
  defaultValue?: string;
  /** Error message, empty for valid input. */
  error?: string;
  /** Disable input. */
  disabled?: boolean;
  /** Preserve digits for review. */
  readOnly?: boolean;
  /** Receive digits after edits. */
  onValueChange?: (code: string) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function InputOtp({
  label = "Access code",
  length = 6,
  defaultValue = "",
  error = "",
  disabled = false,
  readOnly = false,
  onValueChange = () => {},
  className = "",
  style = {},
}: InputOtpProps) {
  const reduced = useReducedMotion();
  const count = Math.max(4, Math.min(8, Math.floor(length))),
    id = useId(),
    fields = useRef<(HTMLInputElement | null)[]>([]);
  const [digits, set] = useState(() =>
    Array.from(
      { length: count },
      (_, i) => defaultValue.replace(/\D/g, "")[i] ?? "",
    ),
  );
  function enter(i: number, text: string) {
    if (readOnly || disabled) return;
    const input = text.replace(/\D/g, "").slice(0, count - i);
    const next = [...digits];
    if (!input) next[i] = "";
    Array.from(input).forEach((digit, j) => (next[i + j] = digit));
    set(next);
    onValueChange(next.join(""));
    const target = fields.current[Math.min(count - 1, i + input.length)];
    target?.focus();
    target?.select();
  }
  return (
    <>
      <style>{`.tx-input-otp{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-input-otp:focus-visible,.tx-input-otp :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-input-otp button{cursor:pointer}
 .tx-input-otp{width:19rem}
.tx-input-otp>div{display:flex;gap:6px}
.tx-input-otp input{min-width:0;flex:1;width:0;text-align:center;height:48px;font:600 18px var(--tx-font-mono);font-variant-numeric:tabular-nums;border:1px solid var(--tx-muted);border-radius:calc(var(--tx-radius)*.6);background:var(--tx-surface);transition:transform var(--tx-dur-fast) var(--tx-ease)}
.tx-input-otp input:focus{border-color:var(--tx-accent);transform:translateY(-2px)}
.tx-input-otp input:disabled{background:var(--tx-surface-2);color:var(--tx-muted)}
.tx-input-otp input[aria-invalid=true]{border-bottom:3px solid var(--tx-accent)}
.tx-input-otp small:not(:empty){display:block;padding-top:10px}
 @media(prefers-reduced-motion:reduce){.tx-input-otp,.tx-input-otp *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-input-otp,.tx-input-otp[data-motion=off],[data-motion=off] .tx-input-otp *,.tx-input-otp[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-input-otp " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
        role="group"
        aria-label={label}
      >
        <div>
          {digits.map((digit, i) => (
            <input
              key={i}
              type="text"
              inputMode="numeric"
              ref={(node) => {
                fields.current[i] = node;
              }}
              disabled={disabled}
              readOnly={readOnly}
              autoComplete={i === 0 ? "one-time-code" : "off"}
              aria-label={"Digit " + (i + 1) + " of " + count}
              aria-invalid={!!error}
              aria-describedby={error ? id : undefined}
              value={digit}
              onFocus={(e) => e.target.select()}
              onClick={(e) => e.currentTarget.select()}
              onChange={(e) => enter(i, e.target.value)}
              onPaste={(e) => {
                e.preventDefault();
                enter(i, e.clipboardData.getData("text"));
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                  e.preventDefault();
                  fields.current[i + (e.key === "ArrowLeft" ? -1 : 1)]?.focus();
                } else if (e.key === "Backspace" && !readOnly) {
                  e.preventDefault();
                  enter(!digit && i ? i - 1 : i, "");
                }
              }}
            />
          ))}
        </div>
        <small id={id}>{error}</small>
      </div>
    </>
  );
}
export default InputOtp;
