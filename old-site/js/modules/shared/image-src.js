export const TINY_IMG_PLACEHOLDER_PREFIX = "data:image/gif;base64,R0lGODlhAQAB";

export function isTinyPlaceholderSrc(src) {
  return typeof src === "string" && src.startsWith(TINY_IMG_PLACEHOLDER_PREFIX);
}
