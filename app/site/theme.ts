import {
  themes,
  backgrounds,
  textures,
} from "@/registry/lib/tx-theme-provider";
import palettes from "./palettes.json";
import { contrast, pairs } from "./contrast";

export const fonts = {
  studio: ['"Inter Tight", sans-serif', '"JetBrains Mono", monospace'],
  editorial: ["Georgia, serif", '"JetBrains Mono", monospace'],
  technical: ['"JetBrains Mono", monospace', '"JetBrains Mono", monospace'],
  classic: ["Arial, sans-serif", '"Courier New", monospace'],
};
export const modes = ["light", "dark", "system"] as const;
export type Settings = {
  theme: (typeof themes)[number];
  mode: (typeof modes)[number];
  accent?: string;
  accentDark?: string;
  accent2?: string;
  bg: (typeof backgrounds)[number];
  texture: (typeof textures)[number];
  opacity: number;
  radius?: number;
  font: keyof typeof fonts;
  motion: "on" | "off";
};
export const initial: Settings = {
  theme: "trivionix",
  mode: "system",
  bg: "solid",
  texture: "none",
  opacity: 0.06,
  font: "studio",
  motion: "on",
};
export function decode(hash: string): Settings {
  const q = new URLSearchParams(hash.replace(/^#/, ""));
  const color = (key: string) => {
    const v = q.get(key)?.replace(/^#/, "");
    return v && /^[0-9a-f]{6}$/i.test(v) ? "#" + v : undefined;
  };
  const range = (key: string, max: number, fallback?: number) => {
    const value = Number(q.get(key));
    return q.has(key) && Number.isFinite(value)
      ? Math.max(0, Math.min(max, value))
      : fallback;
  };
  return {
    theme: themes.find((t) => t === q.get("theme")) ?? initial.theme,
    mode: modes.find((t) => t === q.get("mode")) ?? initial.mode,
    accent: color("accent"),
    accentDark: color("accentDark"),
    accent2: color("accent2"),
    bg: backgrounds.find((b) => b === q.get("bg")) ?? initial.bg,
    texture: textures.find((t) => t === q.get("texture")) ?? initial.texture,
    opacity: range("opacity", 1, initial.opacity)!,
    radius: range("radius", 28),
    font: Object.hasOwn(fonts, q.get("font") ?? "")
      ? (q.get("font") as Settings["font"])
      : initial.font,
    motion: q.get("motion") === "off" ? "off" : "on",
  };
}
export function encode(s: Settings) {
  const q = new URLSearchParams();
  for (const [key, v] of Object.entries(s))
    if (v !== undefined) q.set(key, String(v).replace(/^#/, ""));
  return q.toString();
}
function darkAccent(color: string, canvas: string) {
  const channels = color
    .slice(1)
    .match(/../g)!
    .map((c) => parseInt(c, 16));
  let result = color;
  for (let step = 1; step <= 255 && contrast(result, canvas) < 3; step++) {
    result =
      "#" +
      channels
        .map((c) =>
          Math.round(c + ((255 - c) * step) / 255)
            .toString(16)
            .padStart(2, "0"),
        )
        .join("");
  }
  return result;
}
export function resolveTheme(s: Settings, mode: "light" | "dark") {
  const vars: Record<string, string> = {
    ...palettes[(s.theme + "-" + mode) as keyof typeof palettes],
  };
  if (mode === "dark") {
    vars["--tx-accent"] =
      s.accentDark ??
      (s.accent
        ? darkAccent(s.accent, vars["--tx-canvas"])
        : vars["--tx-accent"]);
  } else if (s.accent) vars["--tx-accent"] = s.accent;
  if (s.accent2) vars["--tx-accent-2"] = s.accent2;
  const accent = vars["--tx-accent"];
  const adjusted = contrast(accent, vars["--tx-accent-ink"]) < 4.5;
  if (adjusted)
    vars["--tx-accent-ink"] =
      contrast(accent, "#000000") > contrast(accent, "#ffffff")
        ? "#000000"
        : "#ffffff";
  const [display, mono] = fonts[s.font];
  Object.assign(vars, {
    "--tx-font-display": display,
    "--tx-font-mono": mono,
    "--tx-texture-opacity": String(s.opacity),
    "--tx-glow": "color-mix(in srgb, var(--tx-accent) 18%, transparent)",
  });
  if (s.radius !== undefined) vars["--tx-radius"] = s.radius + "px";
  const checks = pairs.map(([a, b, min]) => ({
    a,
    b,
    min,
    ratio: contrast(vars["--tx-" + a], vars["--tx-" + b]),
  }));
  return { vars, checks, adjusted };
}
export function cssFor(s: Settings, scoped = false) {
  const selector = scoped
    ? '[data-tx-custom="' + themeId(s) + '"]'
    : ':root, [data-tx-theme="' + s.theme + '"]';
  const rule = (mode: "light" | "dark") =>
    selector +
    " {\n" +
    Object.entries(resolveTheme(s, mode).vars)
      .map(([k, v]) => "  " + k + ": " + v + (scoped ? " !important;" : ";"))
      .join("\n") +
    "\n  background-color: var(--tx-canvas);\n  color: var(--tx-ink);\n  font-family: var(--tx-font-display);\n}";
  const colors =
    s.mode === "system"
      ? rule("light") +
        "\n@media (prefers-color-scheme: dark) {\n" +
        rule("dark") +
        "\n}"
      : rule(s.mode);
  return (
    '/* Use with tx-tokens.css and data-tx-bg="' +
    s.bg +
    '" data-tx-texture="' +
    s.texture +
    '" data-motion="' +
    s.motion +
    '" */\n' +
    colors +
    (!scoped && s.motion === "off"
      ? "\n*, *::before, *::after { animation: none !important; transition: none !important; }"
      : "")
  );
}
export function themeId(s: Settings) {
  return btoa(encode(s))
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replace(/=+$/, "");
}
export function registryTheme(s: Settings) {
  const map = (mode: "light" | "dark") =>
    Object.fromEntries(
      Object.entries(resolveTheme(s, mode).vars).map(([key, v]) => [
        key.slice(2),
        v,
      ]),
    );
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    type: "registry:theme",
    name: "theme-" + s.theme,
    cssVars: { light: map("light"), dark: map("dark") },
  };
}
