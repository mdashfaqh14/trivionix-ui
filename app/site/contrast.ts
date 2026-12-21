function luminance(value: string) {
  if (!/^#[a-f0-9]{6}$/i.test(value))
    throw Error("Expected six-digit hex token, got " + value);
  return [0.2126, 0.7152, 0.0722].reduce((sum, w, i) => {
    const c = parseInt(value.slice(1 + i * 2, 3 + i * 2), 16) / 255;
    return sum + w * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  }, 0);
}
export function contrast(a: string, b: string) {
  const x = luminance(a),
    y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
export const pairs = [
  ["ink", "canvas", 7],
  ["ink", "surface", 7],
  ["muted", "canvas", 4.5],
  ["muted", "surface", 4.5],
  ["accent-ink", "accent", 4.5],
  ["accent", "canvas", 3],
] as const;
