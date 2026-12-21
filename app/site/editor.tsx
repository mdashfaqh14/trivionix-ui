"use client";
import { type CSSProperties, type ReactNode } from "react";
import {
  TxTheme,
  themes,
  backgrounds,
  textures,
} from "@/registry/lib/tx-theme-provider";
import { CopyButton } from "./shell";
import {
  cssFor,
  encode,
  fonts,
  modes,
  resolveTheme,
  themeId,
  type Settings,
} from "./theme";
import type { Studio } from "./use-settings";

export function Live({
  studio,
  children,
}: {
  studio: Studio;
  children: ReactNode;
}) {
  const { s, mode } = studio;
  return (
    <TxTheme
      className="live"
      theme={s.theme}
      mode={mode}
      background={s.bg}
      texture={s.texture}
      motion={s.motion}
      style={
        {
          ...resolveTheme(s, mode).vars,
          fontFamily: "var(--tx-font-display)",
        } as CSSProperties
      }
    >
      {children}
    </TxTheme>
  );
}
export async function source(slug: string, tab: string) {
  const url =
    tab === "HTML"
      ? "/html/" + slug + ".template"
      : tab === "Prompt"
        ? "/prompts/" + slug + ".json"
        : "/r/" + slug + ".json";
  const res = await fetch(url);
  if (!res.ok) throw Error("Unavailable");
  if (tab === "HTML") return res.text();
  const item = await res.json();
  return (tab === "Prompt" ? item.prompt : item.files[0].content) as string;
}
async function themed(slug: string, s: Settings) {
  const code = await source(slug, "React");
  const name = code.match(/export default (\w+);/)?.[1];
  if (!name) throw Error("Missing component");
  const mode = s.mode === "system" ? "" : ' data-theme="' + s.mode + '"';
  return (
    code +
    `
export function Themed${name}(props: React.ComponentProps<typeof ${name}>) {
  return <div data-tx-custom="${themeId(s)}" data-tx-theme="${s.theme}"${mode}
    data-tx-bg="${s.bg}" data-tx-texture="${s.texture}" data-motion="${s.motion}">
    <style>{${JSON.stringify(cssFor(s, true))}}</style>
    <${name} {...props} />
  </div>
}
`
  );
}
function Choice<T extends string>({
  title,
  value,
  items,
  change,
}: {
  title: string;
  value: T;
  items: readonly T[];
  change: (value: T) => void;
}) {
  return (
    <label>
      {title}
      <select value={value} onChange={(e) => change(e.target.value as T)}>
        {items.map((i) => (
          <option key={i} value={i}>
            {i}
          </option>
        ))}
      </select>
    </label>
  );
}
export function Editor({ studio, slug }: { studio: Studio; slug: string }) {
  const { s, set, mode, reset } = studio;
  const { vars, checks, adjusted } = resolveTheme(s, mode);
  const failures = checks.filter((c) => c.ratio < c.min);
  const radius = parseFloat(vars["--tx-radius"]);
  return (
    <div className="editor">
      <div className="row">
        <h2>Theme</h2>
        <button onClick={reset}>Reset</button>
      </div>
      <Choice
        title="Preset"
        items={themes}
        value={s.theme}
        change={(theme) =>
          set({
            theme,
            accent: undefined,
            accentDark: undefined,
            accent2: undefined,
            radius: undefined,
          })
        }
      />
      <div className="seg">
        {modes.map((mode) => (
          <button
            key={mode}
            aria-pressed={mode === s.mode}
            onClick={() => set({ mode })}
          >
            {mode}
          </button>
        ))}
      </div>
      <div className="colors">
        {(["accent", "accent2", "accentDark"] as const).map((key) => {
          const value =
            key === "accent2"
              ? vars["--tx-accent-2"]
              : resolveTheme(s, key === "accent" ? "light" : "dark").vars[
                  "--tx-accent"
                ];
          const title =
            key === "accent"
              ? "Accent"
              : key === "accentDark"
                ? "Dark accent"
                : "Accent 2";
          return (
            <label key={key}>
              {title}
              <span className="pick">
                <input
                  aria-label={title}
                  type="color"
                  value={value}
                  onChange={(e) => set({ [key]: e.target.value })}
                />
                {value}
              </span>
            </label>
          );
        })}
      </div>
      {s.accentDark ? (
        <button onClick={() => set({ accentDark: undefined })}>
          Use automatic dark accent
        </button>
      ) : (
        <small>Dark accent brightens automatically for 3:1 contrast.</small>
      )}
      <div role="status" className="contrast">
        <strong>
          {failures.length ? "Check contrast" : "Contrast passes"} ·{" "}
          {checks.find((c) => c.a === "accent-ink")!.ratio.toFixed(2)}:1
        </strong>
        {adjusted && (
          <p>
            Accent text adjusted to{" "}
            {vars["--tx-accent-ink"] === "#000000" ? "black" : "white"} to meet
            4.5:1.
          </p>
        )}
        {failures.map((c) => (
          <p key={c.a + c.b}>
            {c.a} on {c.b} needs {c.min}:1.
          </p>
        ))}
      </div>
      <div className="colors">
        <Choice
          title="Background"
          items={backgrounds}
          value={s.bg}
          change={(bg) => set({ bg })}
        />
        <Choice
          title="Texture"
          items={textures}
          value={s.texture}
          change={(texture) => set({ texture })}
        />
      </div>
      <label>
        Texture opacity <span>{Math.round(s.opacity * 100)}%</span>
        <input
          aria-label="Texture opacity"
          type="range"
          max="100"
          value={s.opacity * 100}
          onChange={(e) => set({ opacity: +e.target.value / 100 })}
        />
      </label>
      <label>
        Radius <span>{radius}px</span>
        <input
          aria-label="Radius"
          type="range"
          max="28"
          value={radius}
          onChange={(e) => set({ radius: +e.target.value })}
        />
      </label>
      <Choice
        title="Font pair"
        items={Object.keys(fonts) as Settings["font"][]}
        value={s.font}
        change={(font) => set({ font })}
      />
      <small>
        {fonts[s.font]
          .map((f) => f.split(",")[0].replaceAll('"', ""))
          .join(" / ")}
      </small>
      <label>
        Preview motion
        <input
          type="checkbox"
          checked={s.motion === "on"}
          onChange={(e) => set({ motion: e.target.checked ? "on" : "off" })}
        />
      </label>
      <div className="outputs">
        <CopyButton label="Copy CSS" get={() => cssFor(s)} />
        <CopyButton
          label="Copy JSON"
          get={() =>
            JSON.stringify(
              {
                settings: s,
                accentDark: resolveTheme(s, "dark").vars["--tx-accent"],
                ...vars,
              },
              null,
              2,
            )
          }
        />
        <a className="btn" href={"/r/theme-" + themeId(s) + ".json"} download>
          shadcn theme ↓
        </a>
        <CopyButton
          label="Share link"
          get={() => location.origin + location.pathname + "#" + encode(s)}
        />
        <CopyButton
          className="primary"
          label="Copy component with this theme"
          get={() => themed(slug, s)}
        />
      </div>
    </div>
  );
}
