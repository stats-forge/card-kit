/**
 * @file `fitWidth`: how a card grows to its content, onto the shared steps unless a width was asked.
 */
import { describe, expect, it } from 'vitest';

import { CARD_STYLE, fitWidth } from '../src/brand.ts';

describe(fitWidth, () => {
  it('keeps a default width its content fits', () => {
    expect(fitWidth({ asked: undefined, needed: 420, defaultWidth: CARD_STYLE.width.wide })).toBe(
      CARD_STYLE.width.wide,
    );
  });

  it('takes the narrowest step holding content wider than the default', () => {
    expect(fitWidth({ asked: undefined, needed: 501, defaultWidth: CARD_STYLE.width.wide })).toBe(
      CARD_STYLE.width.broad,
    );
  });

  it('takes the narrowest step holding the content when the card names no default', () => {
    expect(fitWidth({ asked: undefined, needed: 120 })).toBe(CARD_STYLE.width.compact);
  });

  it('grows past the widest step by what the content needs, rounded up', () => {
    expect(fitWidth({ asked: undefined, needed: 640.2 })).toBe(641);
  });

  it('grows an asked width only as far as the content needs, off the steps', () => {
    expect(fitWidth({ asked: 250, needed: 311.4, defaultWidth: CARD_STYLE.width.wide })).toBe(312);
  });

  it('keeps an asked width its content fits, even below the default', () => {
    expect(fitWidth({ asked: 300, needed: 280, defaultWidth: CARD_STYLE.width.wide })).toBe(300);
  });
});
