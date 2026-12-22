"use client";
import { type CSSProperties, useState } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type TransferListProps = {
  /** Distinct stop names in display order. */
  items?: string[];
  /** Initially included stops. */
  defaultValue?: string[];
  /** Lock both lists. */
  disabled?: boolean;
  /** Receive the included stops. */
  onValueChange?: (items: string[]) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function TransferList({
  items = ["Grove", "Quarry", "River"],
  defaultValue = ["River"],
  disabled = false,
  onValueChange = () => {},
  className = "",
  style = {},
}: TransferListProps) {
  const reduced = useReducedMotion();
  const [included, setIncluded] = useState(defaultValue),
    [checked, setChecked] = useState<string[]>([]),
    [message, announce] = useState("");
  function move(pending: string[], remove: boolean) {
    const next = remove
      ? included.filter((item) => !pending.includes(item))
      : [...included, ...pending];
    setChecked(checked.filter((item) => !pending.includes(item)));
    setIncluded(next);
    announce((remove ? "Removed " : "Added ") + pending.length);
    onValueChange(next);
  }
  return (
    <>
      <style>{`.tx-transfer-list{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-transfer-list:focus-visible,.tx-transfer-list :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-transfer-list button{cursor:pointer}
 .tx-transfer-list{width:20rem}
.tx-transfer-list fieldset{margin:0;padding:10px 12px;border:1px solid var(--tx-line);border-radius:var(--tx-radius);min-width:0}
.tx-transfer-list fieldset+fieldset{margin-top:14px}
.tx-transfer-list legend{font-weight:650;padding:0 6px}
.tx-transfer-list fieldset div{max-height:10rem;overflow:auto;color:var(--tx-muted)}
.tx-transfer-list label{display:flex;align-items:center;gap:10px;padding:7px;color:var(--tx-ink);cursor:pointer;overflow-wrap:anywhere}
.tx-transfer-list label:hover{background:var(--tx-surface-2)}
.tx-transfer-list input{accent-color:var(--tx-accent);width:17px;height:17px;flex:none}
.tx-transfer-list button{width:100%;margin-top:8px;padding:8px 12px;background:var(--tx-ink);color:var(--tx-surface);border-radius:calc(var(--tx-radius)*.7);transition:transform var(--tx-dur-fast) var(--tx-ease)}
.tx-transfer-list button:active{transform:scale(.98)}
.tx-transfer-list button:disabled{background:var(--tx-surface);color:var(--tx-muted);cursor:not-allowed}
.tx-transfer-list output:not(:empty){display:block;margin-top:8px;font-size:14px}
 @media(prefers-reduced-motion:reduce){.tx-transfer-list,.tx-transfer-list *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-transfer-list,.tx-transfer-list[data-motion=off],[data-motion=off] .tx-transfer-list *,.tx-transfer-list[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-transfer-list " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        {["Available", "Included"].map((label, i) => {
          const rows = items.filter((item) => included.includes(item) === !!i),
            pending = rows.filter((item) => checked.includes(item));
          return (
            <fieldset key={label} disabled={disabled}>
              <legend>{label}</legend>
              <div>
                {rows.length === 0
                  ? "No stops"
                  : rows.map((item) => (
                      <label key={item}>
                        <input
                          type="checkbox"
                          checked={checked.includes(item)}
                          onChange={(e) =>
                            setChecked(
                              e.target.checked
                                ? [...checked, item]
                                : checked.filter((x) => x !== item),
                            )
                          }
                        />
                        {item}
                      </label>
                    ))}
              </div>
              <button
                type="button"
                disabled={!pending.length}
                onClick={() => move(pending, !!i)}
              >
                {i ? "Remove selected ↑" : "Add selected ↓"}
              </button>
            </fieldset>
          );
        })}
        <output>{message}</output>
      </div>
    </>
  );
}
export default TransferList;
