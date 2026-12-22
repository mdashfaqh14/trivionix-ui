"use client";
import { type CSSProperties, useRef, useState } from "react";
import { useReducedMotion } from "@/registry/lib/use-reduced-motion";

export type FileInputProps = {
  /** Visible drop prompt. */
  label?: string;
  /** Maximum file size in bytes. */
  maxBytes?: number;
  /** Prevent picking or dropping. */
  disabled?: boolean;
  /** External pending percentage, or null for local reading. */
  progress?: number | null;
  /** Validation message before the first selection. */
  initialError?: string;
  /** Receive a successfully read file or removal. */
  onFileChange?: (file: File | null) => void;
  /** Additional root classes. */
  className?: string;
  /** Root style and token overrides. */
  style?: CSSProperties;
};
export function FileInput({
  label = "Drop a photo or note",
  maxBytes = 5000000,
  disabled = false,
  progress = null,
  initialError = "",
  onFileChange = () => {},
  className = "",
  style = {},
}: FileInputProps) {
  const reduced = useReducedMotion();
  const input = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false),
    [error, setError] = useState(initialError),
    [message, setMessage] = useState(""),
    [reading, setReading] = useState(false),
    [local, setLocal] = useState<number | null>(null),
    [image, setImage] = useState(""),
    [text, setText] = useState(""),
    [ready, setReady] = useState(false);
  const busy = reading || progress !== null,
    locked = disabled || busy,
    percent = progress ?? local;
  function reset() {
    if (input.current) input.current.value = "";
    setLocal(null);
    setError("");
    setReady(false);
    setMessage("");
    setText("");
    setImage("");
  }
  function read(file?: File) {
    if (locked || !file) return;
    reset();
    if (file.size > maxBytes) {
      setError("File exceeds " + maxBytes + " bytes.");
      onFileChange(null);
      return;
    }
    const reader = new FileReader(),
      photo = /^image\/(jpeg|png|webp|gif)$/.test(file.type);
    setMessage("Reading…");
    setLocal(0);
    setReading(true);
    reader.onprogress = (e) => {
      if (e.total) setLocal((100 * e.loaded) / e.total);
    };
    reader.onerror = () => {
      setReading(false);
      setLocal(null);
      setError("Unable to read this file.");
      onFileChange(null);
    };
    reader.onload = () => {
      setReading(false);
      setMessage(file.name + " · " + file.size + " bytes");
      setLocal(100);
      setReady(true);
      if (photo) setImage(String(reader.result));
      else if (file.type.startsWith("text/"))
        setText(String(reader.result).slice(0, 120));
      onFileChange(file);
    };
    if (photo) reader.readAsDataURL(file);
    else reader.readAsText(file);
  }
  return (
    <>
      <style>{`.tx-file-input{min-width:0;max-width:100%;font:500 15px/1.4 var(--tx-font-display);color:var(--tx-ink)}
 .tx-file-input:focus-visible,.tx-file-input :focus-visible{outline:2px solid var(--tx-ink);outline-offset:3px}
 .tx-file-input button{cursor:pointer}
 .tx-file-input{width:20rem}
.tx-file-input label{display:grid;place-items:center;position:relative;background:var(--tx-surface);border:1px dashed var(--tx-muted);border-radius:var(--tx-radius);min-height:96px;padding:14px;transition:transform var(--tx-dur-fast) var(--tx-ease)}
.tx-file-input label[data-drag=true]{border-color:var(--tx-accent);transform:scale(.98)}
.tx-file-input label:focus-within{outline:2px solid var(--tx-ink);outline-offset:3px}
.tx-file-input input{position:absolute;inset:0;width:100%;height:100%;cursor:pointer;opacity:0}
.tx-file-input label:has(:disabled){color:var(--tx-muted)}
.tx-file-input input:disabled{cursor:not-allowed}
.tx-file-input progress{width:100%;accent-color:var(--tx-accent)}
.tx-file-input output:not(:empty),.tx-file-input .preview:not(:empty){display:block;padding:8px 0;overflow-wrap:anywhere;font-size:14px}
.tx-file-input .preview{color:var(--tx-muted)}
.tx-file-input .preview div{height:128px;background:no-repeat center/contain}
.tx-file-input button{text-decoration:underline;text-underline-offset:3px;padding:8px}
 @media(prefers-reduced-motion:reduce){.tx-file-input,.tx-file-input *{transition:none!important;animation:none!important}}
 [data-motion=off] .tx-file-input,.tx-file-input[data-motion=off],[data-motion=off] .tx-file-input *,.tx-file-input[data-motion=off] *{transition:none!important;animation:none!important}`}</style>
      <div
        className={"tx-file-input " + className}
        style={style}
        data-motion={reduced ? "off" : undefined}
      >
        <label
          data-drag={drag}
          onDragOver={(e) => {
            e.preventDefault();
            if (!locked) setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            if (!locked) read(e.dataTransfer.files[0]);
          }}
        >
          {label}
          <input
            ref={input}
            type="file"
            disabled={disabled}
            aria-invalid={!!error}
            aria-disabled={busy}
            onClick={(e) => {
              if (busy) e.preventDefault();
            }}
            onChange={(e) => read(e.target.files?.[0])}
          />
        </label>
        <output>{error || (busy ? "Reading…" : message)}</output>
        {percent !== null && (
          <progress aria-label="Reading file" value={percent} max="100" />
        )}
        <div className="preview">
          {image && (
            <div
              role="img"
              aria-label="Photo preview"
              style={{ backgroundImage: "url(" + image + ")" }}
            />
          )}
          {text}
        </div>
        {ready && (
          <button
            type="button"
            disabled={disabled}
            aria-disabled={busy}
            onClick={() => {
              if (!locked) {
                reset();
                onFileChange(null);
                input.current?.focus();
              }
            }}
          >
            Remove file
          </button>
        )}
      </div>
    </>
  );
}
export default FileInput;
