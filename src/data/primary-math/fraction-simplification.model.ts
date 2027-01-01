export interface FractionSimplificationState {
  numerator: number;
  denominator: number;
  greatestCommonDivisor: number;
  simplifiedNumerator: number;
  simplifiedDenominator: number;
  alreadySimplest: boolean;
}

function gcd(a: number, b: number): number {
  let left = a;
  let right = b;
  while (right !== 0) {
    [left, right] = [right, left % right];
  }
  return left;
}

/**
 * Reduces a positive proper fraction within this topic's finite demonstration range.
 * The bounded range is for the interactive example only, not a restriction on the rule.
 */
export function getFractionSimplification(
  numerator: number,
  denominator: number,
): FractionSimplificationState | null {
  if (![numerator, denominator].every(Number.isFinite)) return null;
  if (![numerator, denominator].every(Number.isInteger)) return null;
  if (denominator < 2 || denominator > 20) return null;
  if (numerator < 1 || numerator >= denominator || numerator > 19) return null;

  const greatestCommonDivisor = gcd(numerator, denominator);
  const simplifiedNumerator = numerator / greatestCommonDivisor;
  const simplifiedDenominator = denominator / greatestCommonDivisor;

  return {
    numerator,
    denominator,
    greatestCommonDivisor,
    simplifiedNumerator,
    simplifiedDenominator,
    alreadySimplest: greatestCommonDivisor === 1,
  };
}
