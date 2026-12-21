import type { CSSProperties, ReactNode, ElementType } from "react";
export const themes = [
  "trivionix",
  "obsidian",
  "editorial",
  "mono",
  "aurora",
  "sunset",
  "ocean",
  "forest",
  "grape",
  "8bit",
] as const;
export const backgrounds = [
  "solid",
  "linear",
  "radial",
  "conic",
  "mesh",
  "aurora",
  "spotlight",
  "beams",
] as const;
export const textures = [
  "none",
  "grain",
  "noise",
  "dots",
  "grid",
  "lines",
  "cross",
  "paper",
  "halftone",
  "scanlines",
  "dither",
] as const;
export type ThemeProps = {
  theme?: (typeof themes)[number];
  mode?: "light" | "dark" | "system";
  background?: (typeof backgrounds)[number];
  texture?: (typeof textures)[number];
  textureOpacity?: number;
  accent?: string;
  accent2?: string;
  radius?: number | string;
  motion?: "off" | "on";
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};
export function TxTheme({
  theme = "trivionix",
  mode,
  background = "solid",
  texture = "none",
  textureOpacity,
  accent,
  accent2,
  radius,
  motion,
  as: Tag = "div",
  className,
  style,
  children,
}: ThemeProps) {
  return (
    <Tag
      data-tx-theme={theme}
      data-theme={mode === "system" ? undefined : mode}
      data-tx-bg={background}
      data-tx-texture={texture}
      data-motion={motion}
      className={className}
      style={
        {
          "--tx-accent": accent,
          "--tx-accent-2": accent2,
          "--tx-radius": typeof radius === "number" ? radius + "px" : radius,
          "--tx-texture-opacity": textureOpacity,
          ...style,
        } as CSSProperties
      }
    >
      {children}
    </Tag>
  );
}
