import { describe, expect, it } from 'vitest';
import { decodeMailto, encodeMailto } from '../src/lib/email';

describe('bot-proof email links', () => {
  it('round-trips a single address', () => {
    expect(decodeMailto(encodeMailto('someone@example.com'))).toBe('mailto:someone@example.com');
  });

  it('round-trips several addresses with a subject', () => {
    const encoded = encodeMailto(['a@example.com', 'b@example.com'], 'My experience with Shah & Amin');
    expect(decodeMailto(encoded)).toBe('mailto:a@example.com,b@example.com?subject=My%20experience%20with%20Shah%20%26%20Amin');
  });

  it('leaves no readable address or mailto: in the encoded text', () => {
    const encoded = encodeMailto('gautampanna.shah@gmail.com');
    expect(encoded).not.toMatch(/@|mailto|gmail|gautam/i);
  });
});
