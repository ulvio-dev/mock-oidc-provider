const HTML_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

/**
 * Escapes a value for safe interpolation into HTML.
 *
 * Accepts unknown because repeated query parameters are arrays at runtime
 * (e.g. ?scope=a&scope=b), whatever their declared type.
 */
export function escapeHtml(value: unknown): string {
  return String(value).replace(/[&<>"']/g, (char) => HTML_ENTITIES[char]);
}
