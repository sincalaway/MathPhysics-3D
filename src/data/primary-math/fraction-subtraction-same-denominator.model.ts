export interface SameDenominatorFractionSubtraction {
  subtrahendNumerator: number;
  minuendNumerator: number;
  differenceNumerator: number;
  denominator: number;
}

/**
 * Subtracts a/n from b/n when they share one denominator.
 * Returns null unless 0 <= a <= b <= n and 2 <= n <= 12.
 */
export function getSameDenominatorFractionSubtraction(
  a: number,
  b: number,
  n: number,
): SameDenominatorFractionSubtraction | null {
  if (![a, b, n].every(Number.isFinite)) return null;
  if (!Number.isInteger(a) || !Number.isInteger(b) || !Number.isInteger(n)) return null;
  if (n < 2 || n > 12 || a < 0 || b < a || b > n) return null;

  return {
    subtrahendNumerator: a,
    minuendNumerator: b,
    differenceNumerator: b - a,
    denominator: n,
  };
}
