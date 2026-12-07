/**
 * A query string's params as a handler takes them.
 * A key given twice is one list, joined on commas the way every list param reads,
 * so `?hide=stars&hide=prs` hides both rather than only the last.
 *
 * @returns One string per key.
 */
export const queryOf = (params: URLSearchParams): Record<string, string> => {
  // one pass: `getAll` per key rescans the whole query, quadratic in a query a visitor writes
  const joined = new Map<string, string>();
  for (const [key, value] of params) {
    const seen = joined.get(key);
    joined.set(key, seen === undefined ? value : `${seen},${value}`);
  }
  return Object.fromEntries(joined);
};
