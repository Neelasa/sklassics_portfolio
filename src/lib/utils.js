/** Join conditional class names without pulling in a dependency. */
export function cx(...parts) {
  return parts.flat().filter(Boolean).join(' ');
}

/** Convert a #RRGGBB (or #RGB) hex colour into an "r, g, b" string for rgba(var(--token), a). */
export function hexToRgb(hex, fallback = '34, 211, 238') {
  if (typeof hex !== 'string') return fallback;
  let value = hex.trim().replace('#', '');
  if (value.length === 3) {
    value = value
      .split('')
      .map((char) => char + char)
      .join('');
  }
  if (!/^[0-9a-fA-F]{6}$/.test(value)) return fallback;
  const number = Number.parseInt(value, 16);
  return `${(number >> 16) & 255}, ${(number >> 8) & 255}, ${number & 255}`;
}

/** True when a string has visible content. */
export function hasText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

/** Shared easing curve for reveals and UI transitions. */
export const EASE_OUT = [0.22, 1, 0.36, 1];
