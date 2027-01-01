export interface SameDenominatorFractionAddition {
  numeratorA: number;
  numeratorB: number;
  sumNumerator: number;
  denominator: number;
}

/**
 * Adds two non-negative fractions that share one denominator.
 * Returns null when the inputs are not integers in the supported range or
 * when the combined numerator exceeds one whole.
 */
export function getSameDenominatorFractionAddition(
  a: number,
  b: number,
  n: number,
): SameDenominatorFractionAddition | null {
  if (![a, b, n].every(Number.isFinite)) return null;
  if (!Number.isInteger(a) || !Number.isInteger(b) || !Number.isInteger(n)) return null;
  if (n < 2 || n > 12 || a < 0 || b < 0 || a + b > n) return null;

  return { numeratorA: a, numeratorB: b, sumNumerator: a + b, denominator: n };
}
