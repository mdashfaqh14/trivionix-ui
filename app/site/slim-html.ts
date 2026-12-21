import decorations from "./decorations.json";
import { resolveTheme, type Settings } from "./theme";

// Keep the mode switch usable even when copying from an explicit light/dark preview.
export function slimHtml(template: string, s: Settings) {
  const rules: Record<string, string> = decorations;
  const palette = (mode: "light" | "dark") =>
    Object.entries(resolveTheme(s, mode).vars)
      .map(([key, value]) => key + ": " + value + ";")
      .join("\n");
  const dark = palette("dark");
  const css = [
    rules.base,
    rules["bg-" + s.bg],
    rules["texture-" + s.texture],
    `:root { ${palette("light")} font-family:var(--tx-font-display); }
 :root[data-theme="dark"] { ${dark} }
 @media (prefers-color-scheme:dark){ :root:not([data-theme]) { ${dark} } }`,
  ].join("\n");
  const mode = s.mode === "system" ? "" : ` data-theme="${s.mode}"`;
  return template
    .replace(
      "<html ",
      `<html data-tx-theme="${s.theme}" data-tx-bg="${s.bg}" data-tx-texture="${s.texture}" data-motion="${s.motion}"${mode} `,
    )
    .replace("<!-- tx:tokens -->", () => "<style>" + css + "</style>");
}
