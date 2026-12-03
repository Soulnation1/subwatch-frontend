// Accepts "#abc", "abc", "#aabbcc" or "aabbcc"; returns "#aabbcc" (lowercase) or null.
export function normalizeHex(input: string): string | null {
  const raw = input.trim().replace(/^#/, "").toLowerCase();
  if (/^[0-9a-f]{3}$/.test(raw)) {
    return "#" + raw.split("").map((c) => c + c).join("");
  }
  if (/^[0-9a-f]{6}$/.test(raw)) return "#" + raw;
  return null;
}

export function isValidHex(input: string): boolean {
  return normalizeHex(input) !== null;
}

// WCAG relative luminance, 0 (black) to 1 (white).
export function getLuminance(hex: string): number {
  const value = normalizeHex(hex) ?? "#000000";
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16) / 255).map((c) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4),
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function isDarkColor(hex: string): boolean {
  return getLuminance(hex) < 0.4;
}

// Readable text colour (white or near-black) to put on top of the given background.
export function getContrastColor(hex: string): string {
  return getLuminance(hex) > 0.5 ? "#101a20" : "#ffffff";
}
