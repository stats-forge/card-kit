import { describe, expect, it } from 'vitest';

import { clampValue, parseArray } from '../src/ops.ts';

describe(parseArray, () => {
  it('reads a hand-typed list, dropping the empty entries', () => {
    expect(parseArray(' a, b,, ')).toStrictEqual(['a', 'b']);
    expect(parseArray(undefined)).toStrictEqual([]);
  });
});

describe(clampValue, () => {
  it.each([
    [5, 5],
    [-1, 0],
    [11, 10],
    [Number.NaN, 0],
  ])('clamps %d to %d', (value, clamped) => {
    expect(clampValue(value, 0, 10)).toBe(clamped);
  });
});
