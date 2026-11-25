/**
 * Email addresses without handing them to spam bots.
 *
 * Bots read a page's raw HTML looking for "name@domain" and "mailto:". So the
 * HTML never contains either: links carry an encoded `data-mailto`, and the
 * visible address is written as "name", a CSS "@", "domain". A tiny script
 * (src/scripts/email-links.ts) turns them back into normal, clickable,
 * copyable addresses as the page loads — visitors see no difference.
 *
 * Use <EmailLink email="…" /> for a visible address, or
 * <Button mailto={encodeMailto(…)}> for an "Email Gautam"-style button.
 */

/** Encoded mailto: link for a `data-mailto` attribute (reversed, then base64). */
export function encodeMailto(to: string | readonly string[], subject?: string): string {
  const list = typeof to === 'string' ? to : to.join(',');
  const href = `mailto:${list}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
  return btoa([...href].reverse().join(''));
}

/** The reverse of encodeMailto — what the browser script does. */
export function decodeMailto(encoded: string): string {
  return [...atob(encoded)].reverse().join('');
}
