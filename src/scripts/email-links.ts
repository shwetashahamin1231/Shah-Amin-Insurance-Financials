/**
 * Turns the bot-proof email links (src/lib/email.ts) back into normal ones:
 * sets each link's mailto: address and replaces the CSS "@" with a real one,
 * so the address can be copied and pasted.
 */
import { decodeMailto } from '../lib/email';

export function initEmailLinks(root: ParentNode = document): void {
  root.querySelectorAll<HTMLAnchorElement>('a[data-mailto]').forEach((link) => {
    try {
      link.href = decodeMailto(link.dataset.mailto ?? '');
      link.removeAttribute('data-mailto');
    } catch (err) {
      console.warn('[email-links]', err);
    }
  });
  root.querySelectorAll('[data-email-at]').forEach((at) => at.replaceWith('@'));
}
