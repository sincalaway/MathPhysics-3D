export interface EquivalentFractionState {
  numerator: number;
  denominator: number;
  multiplier: number;
  equivalentNumerator: number;
  equivalentDenominator: number;
}

/**
 * Creates an equivalent fraction by multiplying numerator and denominator by
 * the same positive integer within the topic's finite demonstration range.
 */
export function getEquivalentFraction(
  numerator: number,
  denominator: number,
  multiplier: number,
): EquivalentFractionState | null {
  if (![numerator, denominator, multiplier].every(Number.isFinite)) return null;
  if (![numerator, denominator, multiplier].every(Number.isInteger)) return null;
  if (denominator < 2 || denominator > 10) return null;
  if (numerator < 0 || numerator > denominator) return null;
  if (multiplier < 2 || multiplier > 6) return null;
  return {
    numerator,
    denominator,
    multiplier,
    equivalentNumerator: numerator * multiplier,
    equivalentDenominator: denominator * multiplier,
  };
}
