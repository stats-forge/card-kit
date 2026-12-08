import { describe, expect, it } from 'vitest';

import { measureText, splitWrappedText, wrapTextMultiline } from '../src/text.ts';

describe(measureText, () => {
  it("sums each character's advance at the font size", () => {
    expect(measureText('', 14)).toBe(0);
    expect(measureText('ii', 10)).toBe(measureText('i', 20));
  });

  it('draws a full-width glyph one em wide', () => {
    expect(measureText('漢字', 12)).toBe(24);
    expect(measureText('ｱ', 12)).toBe(12);
  });

  it.each(['\u3000', '\u9FFF', '\uFF00', '\uFFEF'])(
    'draws %j, at the edge of a full-width range, one em wide',
    (glyph) => {
      expect(measureText(glyph, 12)).toBe(12);
    },
  );

  it.each(['\u2FFF', '\uA000', '\uFEFF', '\uFFF0'])(
    'draws %j, just past a full-width range, at its own advance',
    (glyph) => {
      expect(measureText(glyph, 12)).toBeLessThan(12);
    },
  );

  it('counts a character outside the table at the average advance, once per code point', () => {
    expect(measureText('😀', 10)).toBe(measureText('é', 10));
  });
});

describe(splitWrappedText, () => {
  it('should return an empty array for empty text', () => {
    expect(splitWrappedText('', 10, 200)).toStrictEqual([]);
  });

  it('should split a two-word string across lines', () => {
    expect(splitWrappedText('hello world', 10, 25)).toStrictEqual(['hello', 'world']);
  });

  it('should split a word wider than maxWidth', () => {
    expect(splitWrappedText('aaaa', 10, 15)).toStrictEqual(['aa', 'aa']);
  });

  it('should handle mix of short and long words', () => {
    expect(splitWrappedText('short looooong', 10, 40)).toStrictEqual(['short', 'looooon', 'g']);
  });

  it('should handle complex whitespace characters', () => {
    expect(splitWrappedText('One         two three', 10, 25)).toStrictEqual([
      'One',
      '     ',
      '  ',
      'two',
      'three',
    ]);
  });

  it('trailing spaces should not cause line breaks', () => {
    expect(splitWrappedText('hi hi ', 10, 12)).toStrictEqual(['hi', 'hi']);
  });

  it('should wrap a long unbroken word in time linear in its length', () => {
    // quadratic, 128K characters took over ten seconds; a description is upstream's to make long
    const started = performance.now();
    const lines = splitWrappedText('a'.repeat(128 * 1024), 14, 300);

    expect(lines.join('')).toHaveLength(128 * 1024);
    expect(performance.now() - started).toBeLessThan(1000);
  });
});

describe(wrapTextMultiline, () => {
  it('should not wrap small texts', () => {
    expect(wrapTextMultiline('Small text should not wrap', 130, 11, 3)).toStrictEqual([
      'Small text should not wrap',
    ]);
  });

  it('should wrap large texts', () => {
    const multiLineText = wrapTextMultiline('Hello world long long long text', 130, 11, 3);
    expect(multiLineText).toStrictEqual(['Hello world long long', 'long text']);
  });

  it('should wrap large texts and limit max lines', () => {
    const multiLineText = wrapTextMultiline('Hello world long long long text', 53, 11, 2);
    expect(multiLineText).toStrictEqual(['Hello', 'world long...']);
  });

  it('should handle chinese characters', () => {
    const multiLineText = wrapTextMultiline(
      '专门为刚开始刷题的同学准备的算法基地，没有最细只有更细，立志用动画将晦涩难懂的算法说的通俗易懂！',
      130,
      11,
      3,
    );
    expect(multiLineText).toHaveLength(3);
    // Plain characters: the escaping happens when the line is serialized into the card.
    expect(multiLineText[0]).toHaveLength(11);
  });
});
