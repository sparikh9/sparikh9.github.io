/**
 * Serialize a value to a JSON-LD string that is safe to embed inside a
 * `<script type="application/ld+json">` via `set:html`.
 *
 * `JSON.stringify` does not escape `<`, so a field value containing the literal
 * `</script>` would close the script element early and inject markup (a stored
 * XSS vector when content flows in from frontmatter, config, or BibTeX).
 * Escaping `<` to its `<` unicode form keeps the JSON valid while making
 * tag-breakout impossible.
 */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
